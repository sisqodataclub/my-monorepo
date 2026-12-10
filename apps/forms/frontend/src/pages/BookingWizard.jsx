// src/pages/BookingWizard.jsx
import React, { useEffect, useState, useMemo, useCallback, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import WizardSteps from "../components/booking/WizardSteps";
import WizardNavigation from "../components/booking/WizardNavigation";
import useQuoteCalculator from "../hooks/useQuoteCalculator";
import useAutoSnapshot, { getSessionId, regenerateSessionId } from "../hooks/useAutoSnapshot";
import api from "../api";
import BookingSuccessModal from "../components/BookingSuccessModal";
import { getServices } from "../lib/api";

// ── Step Indicator ─────────────────────────────────────────────
function StepIndicator({ step, stepsOrder }) {
  const total = stepsOrder.length;
  const currentIdx = stepsOrder.indexOf(step);
  const current = currentIdx >= 0 ? currentIdx + 1 : 1;
  const pct = total > 0 ? Math.round((current / total) * 100) : 0;
  return (
    <nav aria-label={`Booking progress: step ${current} of ${total}`} className="w-full">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs sm:text-sm font-semibold text-slate-700">
          Step {current} of {total}
        </span>
        <span className="text-xs sm:text-sm font-medium text-green-700">{pct}%</span>
      </div>
      <div
        className="w-full h-2 rounded-full bg-slate-200 overflow-hidden"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label={`Booking progress ${pct}% complete`}
      >
        <div
          className="h-full bg-green-600 transition-all duration-300 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
      <ol className="mt-2 hidden sm:flex items-center justify-between gap-1" aria-hidden="true">
        {stepsOrder.map((s, i) => {
          const done = i < currentIdx;
          const active = i === currentIdx;
          return (
            <li key={s} className="flex-1">
              <div
                className={`h-1.5 rounded-full ${done || active ? 'bg-green-600' : 'bg-slate-200'}`}
              />
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

// 👇 Tenant constant (read from env, fallback to DDEEP)
const TENANT = import.meta.env.VITE_TENANT || "DDEEP";

const SIZED_AREAS = ["Kitchen", "Bedroom"];
const SPECIAL_SERVICE = "Carpet, Upholstery & Appliances Cleaning ONLY";

const INITIAL_DETAILS = {
  name: "", email: "", phone: "", furnished_status: "",
  parking: "", biohazard: "", payment_method: "",
  booking_date: "", timeslot: "", postcode: "", address: ""
};

export default function BookingWizard() {
  const navigate = useNavigate();
  const scrollContainerRef = useRef(null);
  const [searchParams] = useSearchParams();
  const quoteId = searchParams.get("quote_id");

  // Pre‑fetched services
  const [allServices, setAllServices] = useState([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [servicesError, setServicesError] = useState(null);

  const [sessionId, setSessionId] = useState(getSessionId());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  // Blocked dates
  const [blockedDates, setBlockedDates] = useState([]);
  const [partiallyBlockedSlots, setPartiallyBlockedSlots] = useState({});

  const [service, setService] = useState("");
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [carpets, setCarpets] = useState({});
  const [appliances, setAppliances] = useState({});
  const [discountCode, setDiscountCode] = useState("");

  const [details, setDetails] = useState(INITIAL_DETAILS);
  const [canProceed, setCanProceed] = useState(false);
  const [showPaymentHint, setShowPaymentHint] = useState(false);
  const [showPropertyHint, setShowPropertyHint] = useState(false);

  // Sensible defaults: date = tomorrow, time = most-popular slot
  useEffect(() => {
    if (details.booking_date && details.timeslot) return;
    const d = new Date();
    d.setDate(d.getDate() + 1);
    const iso = d.toISOString().slice(0, 10);
    setDetails((prev) => ({
      ...prev,
      booking_date: prev.booking_date || iso,
      timeslot: prev.timeslot || "10:00 - 12:00",
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch all services once
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const data = await getServices(); // fetches ALL pages
        setAllServices(data);
      } catch (err) {
        console.error(err);
        setServicesError("Failed to load services. Please refresh the page.");
      } finally {
        setServicesLoading(false);
      }
    };
    fetchAll();
  }, []);

  // Memoized filtered lists
  const cleaningServices = useMemo(() => {
    return allServices.filter((s) => s.category_name?.toLowerCase() === "cleaning_services");
  }, [allServices]);

  const areasServices = useMemo(() => {
    return allServices.filter((s) => {
      const cat = s.category_name?.toLowerCase();
      return cat === "areas" && !s.name.includes("_");
    });
  }, [allServices]);

  const carpetsServices = useMemo(() => {
    return allServices.filter((s) => s.category_name?.toLowerCase() === "carpets");
  }, [allServices]);

  const appliancesServices = useMemo(() => {
    return allServices.filter((s) => s.category_name?.toLowerCase() === "appliances");
  }, [allServices]);

  const allAreas = useMemo(() => {
    return allServices.filter((s) => s.category_name?.toLowerCase() === "areas");
  }, [allServices]);

  // Build a map from area name to service ID
  const areaNameToId = useMemo(() => {
    const map = {};
    allAreas.forEach(area => {
      map[area.name] = area.id;
    });
    return map;
  }, [allAreas]);

  // Step flow
  // Fewer steps: 6=Your details (address+contact), 7=Review, 8=Schedule (date+time), 9=Confirm
  const normalFlow = useMemo(() => [1, 2, 3, 4, 5, 6, 7, 8, 9], []);
  const carpetFlow = useMemo(() => [1, 4, 5, 6, 7, 8, 9], []);
  const stepsOrder = useMemo(() =>
    service === SPECIAL_SERVICE ? carpetFlow : normalFlow
  , [service, carpetFlow, normalFlow]);

  const { baseQuote, furnishedFee, biohazardFee, discount, finalTotal, breakdown } =
    useQuoteCalculator({
      selectedAreas, quantities, carpets, appliances, details, discountCode,
    });

  const goNext = useCallback(() => {
    // Block advancing from the schedule/payment step (8) until a payment method is selected.
    // Payment method is chosen on step 8 (PersonalDetails), NOT step 9 (Final Confirmation).
    if ((step === 8 || step === 9) && !details.payment_method) {
      setError("Please select a payment method to continue");
      setShowPaymentHint(true);
      return;
    }
    // Block advancing from 'Your details' (step 6) until Property Specifics are all selected.
    if (step === 6 && (!details.furnished_status || !details.parking || !details.biohazard)) {
      setError("Please complete the Property Specifics section to continue");
      setShowPropertyHint(true);
      return;
    }
    directionRef.current = "next";
    const idx = stepsOrder.indexOf(step);
    if (stepsOrder[idx + 1]) setStep(stepsOrder[idx + 1]);
    setError(null);
  }, [step, stepsOrder, details.payment_method, details.furnished_status, details.parking, details.biohazard]);

  const goPrev = useCallback(() => {
    directionRef.current = "back";
    const idx = stepsOrder.indexOf(step);
    if (stepsOrder[idx - 1]) setStep(stepsOrder[idx - 1]);
    setError(null);
  }, [step, stepsOrder]);

  const resetAll = useCallback(() => {
    setStep(1);
    setService("");
    setSelectedAreas([]);
    setQuantities({});
    setCarpets({});
    setAppliances({});
    setDiscountCode("");
    setDetails(INITIAL_DETAILS);
    setError(null);
  }, []);

  // Clear the payment hint as soon as a payment method is selected
  useEffect(() => {
    if (details.payment_method) setShowPaymentHint(false);
  }, [details.payment_method]);

  // Clear the property hint as soon as all three Property Specifics are selected
  useEffect(() => {
    if (details.furnished_status && details.parking && details.biohazard) setShowPropertyHint(false);
  }, [details.furnished_status, details.parking, details.biohazard]);

  // Scroll to top on step change
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [step]);

  // Umami funnel: fire a custom event each time the user enters a wizard step
  // Step names are stable, human-readable labels for the current wizard steps.
  const STEP_NAMES = {
    1: "service",
    2: "property",
    3: "quantity",
    4: "appliances",
    5: "carpets",
    6: "details",
    7: "review",
    8: "date-time",
    9: "payment",
  };
  // Track direction of the most recent transition so the wizard-step event can report it.
  const directionRef = useRef("next");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stepIndex = stepsOrder.indexOf(step);
    const stepName = STEP_NAMES[step] || `step-${step}`;
    window.umami?.track("wizard-step", {
      step: stepIndex >= 0 ? stepIndex + 1 : step,
      stepName,
      direction: directionRef.current,
    });
    // Reset to default so the next transition defaults to 'next' unless set otherwise
    directionRef.current = "next";
  }, [step, stepsOrder]);

  // Umami funnel: fire a distinct 'wizard-complete' event when the success modal opens
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (showSuccess) {
      window.umami?.track("wizard-complete", { step: 9, stepName: "payment" });
    }
  }, [showSuccess]);

  // Umami funnel: fire 'wizard-abandon' if the user leaves mid-wizard (open, not complete)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleAbandon = () => {
      if (showSuccess) return;
      const stepIndex = stepsOrder.indexOf(step);
      const stepName = STEP_NAMES[step] || `step-${step}`;
      window.umami?.track("wizard-abandon", {
        step: stepIndex >= 0 ? stepIndex + 1 : step,
        stepName,
      });
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") handleAbandon();
    };
    window.addEventListener("beforeunload", handleAbandon);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("beforeunload", handleAbandon);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [step, stepsOrder, showSuccess]);

  // Reset when service changes
  useEffect(() => {
    if (service === "") return;
    setSelectedAreas([]);
    setQuantities({});
    setCarpets({});
    setAppliances({});
    setDiscountCode("");
    setDetails(INITIAL_DETAILS);
  }, [service]);

  // Set step after service selection
  useEffect(() => {
    if (!service) return;
    setStep(service === SPECIAL_SERVICE ? 4 : 2);
  }, [service]);

  // Auto‑reset on step 1
  useEffect(() => {
    if (step === 1) {
      setService("");
      setSelectedAreas([]);
      setQuantities({});
      setCarpets({});
      setAppliances({});
      setDiscountCode("");
      setDetails(INITIAL_DETAILS);
      setError(null);
    }
  }, [step]);

  // Fetch blocked times
  useEffect(() => {
    const fetchBlockedTimes = async () => {
      try {
        const res = await api.get("/api/blocked-times/");
        setBlockedDates(res.data.fully_blocked_dates || []);
        setPartiallyBlockedSlots(res.data.partially_blocked_slots || {});
      } catch (err) {
        console.error("Failed to fetch blocked times", err);
      }
    };
    fetchBlockedTimes();
  }, []);

  const snapshotPayload = useMemo(() => ({
    selected_areas: selectedAreas,
    quantities: {
      ...quantities, Carpets: carpets, Appliances: appliances,
      furnished_fee: furnishedFee, biohazard_fee: details.biohazard ? biohazardFee : 0,
      discount: discount ?? 0, booking_date: details.booking_date, timeslot: details.timeslot,
    },
    details,
  }), [selectedAreas, quantities, carpets, appliances, furnishedFee, biohazardFee, discount, details]);

  useAutoSnapshot(sessionId, snapshotPayload);

  // ✅ CORRECTED handleSubmit – includes variation IDs regardless of selectedAreas
  const handleSubmit = async () => {
    setLoading(true);
    setError(null);

    if (!details.payment_method) {
      setError("Please select a payment method to continue");
      setShowPaymentHint(true);
      setLoading(false);
      return;
    }

    if (!details.furnished_status || !details.parking || !details.biohazard) {
      setError("Please complete the Property Specifics section to continue");
      setShowPropertyHint(true);
      setLoading(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(details.email)) {
      setError("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    const normalAreas = selectedAreas.filter((a) => !SIZED_AREAS.includes(a));
    const sizedAreas = {};

    const getId = (name) => areaNameToId[name];

    // Process sized areas – directly use variation quantities
    SIZED_AREAS.forEach(area => {
      const sizes = ["Small", "Medium", "Large"];
      sizes.forEach(size => {
        const variationName = `${area}_${size}`;
        const varId = getId(variationName);
        if (varId && (quantities[varId] || 0) > 0) {
          sizedAreas[varId] = quantities[varId];
        }
      });
    });

    // Process normal areas (non‑sized)
    const normalQuantities = {};
    normalAreas.forEach(area => {
      const areaId = getId(area);
      if (areaId && (quantities[areaId] || 0) > 0) {
        normalQuantities[areaId] = quantities[areaId];
      } else {
        // Fallback – should not happen
        normalQuantities[area] = quantities[area] ?? 1;
      }
    });

    const allQuantities = {
      ...sizedAreas,
      ...normalQuantities,
      ...carpets,
      ...appliances,
      furnished_fee: furnishedFee,
      biohazard_fee: details.biohazard ? biohazardFee : 0,
      discount: discount ?? 0,
    };

    try {
      const payload = {
        session_id: sessionId,
        ...details,
        selected_areas: [service, ...normalAreas],
        quantities: allQuantities,
        total: finalTotal,
        payment_method: details.payment_method,
        items_breakdown: breakdown,
      };

      // 👇 CRITICAL FIX: Send the X-Tenant header so the booking is saved to DDEEP
      const res = await api.post("/api/bookings/", payload, {
        headers: {
          "X-Tenant": TENANT,
        },
      });

      if (res.status === 200 || res.status === 201) {
        const paymentlink = res.data.paymentlink;
        if (paymentlink) {
          window.location.href = paymentlink;
          return;
        }
        setShowSuccess(true);
        resetAll();
        setSessionId(regenerateSessionId());
      }
    } catch (err) {
      console.error("Booking Error:", err);
      if (err.response && err.response.data) {
        const backendErrors = err.response.data;
        const firstKey = Object.keys(backendErrors)[0];
        const firstMessage = Array.isArray(backendErrors[firstKey])
          ? backendErrors[firstKey][0]
          : backendErrors[firstKey];
        setError(`${firstKey.charAt(0).toUpperCase() + firstKey.slice(1)}: ${firstMessage}`);
      } else {
        setError("Failed to process your booking. Please check your details and try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  // --- SEO: Service + LocalBusiness structured data for /form ---
  const bookingSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://api.ddeepcleaningservices.com/#business",
        "name": "D Deep Cleaning Services",
        "url": "https://api.ddeepcleaningservices.com/",
        "telephone": "+447459416262",
        "email": "clean@ddeepcleaningservices.com",
        "priceRange": "££",
        "areaServed": { "@type": "City", "name": "Manchester" },
        "address": { "@type": "PostalAddress", "addressLocality": "Manchester", "addressCountry": "GB" },
        "sameAs": ["https://maps.app.goo.gl/dmvQbxfjnpCDM6a9A"],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Cleaning Services",
          "itemListElement": [
            { "@type": "Offer", "name": "1-bedroom cleaning", "price": "100", "priceCurrency": "GBP" },
            { "@type": "Offer", "name": "2-bedroom cleaning", "price": "140", "priceCurrency": "GBP" },
            { "@type": "Offer", "name": "3-bedroom cleaning", "price": "180", "priceCurrency": "GBP" },
            { "@type": "Offer", "name": "4-bedroom+ cleaning", "price": "230", "priceCurrency": "GBP" }
          ]
        }
      },
      {
        "@type": "Service",
        "@id": "https://api.ddeepcleaningservices.com/form#service",
        "name": "Online Cleaning Service Booking",
        "serviceType": "Professional Cleaning Service",
        "provider": { "@id": "https://api.ddeepcleaningservices.com/#business" },
        "areaServed": { "@type": "City", "name": "Manchester" },
        "offers": {
          "@type": "Offer",
          "url": "https://api.ddeepcleaningservices.com/form",
          "priceCurrency": "GBP",
          "availability": "https://schema.org/InStock",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "minPrice": "100",
            "priceCurrency": "GBP"
          }
        },
        "potentialAction": {
          "@type": "ReserveAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://api.ddeepcleaningservices.com/form",
            "inLanguage": "en-GB",
            "actionPlatform": [
              "http://schema.org/DesktopWebPlatform",
              "http://schema.org/MobileWebPlatform"
            ]
          },
          "result": { "@type": "Reservation", "name": "Cleaning Service Booking" }
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://api.ddeepcleaningservices.com/" },
          { "@type": "ListItem", "position": 2, "name": "Book a Cleaning Service", "item": "https://api.ddeepcleaningservices.com/form" }
        ]
      }
    ]
  };

  // -----------------------------------------------------
  // RENDER: Skeleton Loader
  // -----------------------------------------------------
  if (servicesLoading) {
    return (
      <div className="flex flex-col h-[100dvh] w-full bg-gradient-to-br from-white to-slate-50 overflow-hidden">
        <div className="flex-1 overflow-y-auto custom-scrollbar relative">
          {/* Tighter Skeleton Header */}
          <header className="pt-4 pb-3 px-4 lg:px-8 bg-white/80 backdrop-blur-md border-b border-slate-200 flex flex-col items-center">
            <div className="h-6 bg-white rounded w-64 sm:w-80 mb-2 animate-pulse"></div>
            <div className="h-3 bg-white rounded w-48 sm:w-64 animate-pulse"></div>
          </header>
          <main className="px-3 py-4 sm:px-4 sm:py-5 lg:p-6">
            <div className="max-w-3xl mx-auto w-full pb-4">
              <div className="bg-white/40 rounded-xl border border-slate-200/50 p-4 sm:p-5 animate-pulse">
                <div className="h-5 bg-gray-700 rounded w-1/3 mb-2"></div>
                <div className="h-3 bg-gray-700 rounded w-2/3 mb-6"></div>
                <div className="space-y-3">
                  <div className="h-14 sm:h-16 bg-gray-700/50 rounded-xl w-full"></div>
                  <div className="h-14 sm:h-16 bg-gray-700/50 rounded-xl w-full"></div>
                  <div className="h-14 sm:h-16 bg-gray-700/50 rounded-xl w-full"></div>
                </div>
              </div>
            </div>
          </main>
        </div>
        <footer className="flex-shrink-0 px-3 py-3 sm:px-4 lg:px-6 bg-white/95 backdrop-blur-md border-t border-slate-200 z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="max-w-3xl mx-auto w-full flex justify-between">
            <div className="h-10 bg-white rounded-lg w-20 sm:w-28 animate-pulse"></div>
            <div className="h-10 bg-white rounded-lg w-20 sm:w-28 animate-pulse"></div>
          </div>
        </footer>
      </div>
    );
  }

  if (servicesError) {
    return (
      <div className="h-[100dvh] w-full bg-white flex items-center justify-center text-slate-900">
        <div className="bg-red-900/30 p-6 rounded-xl text-center">
          <p>{servicesError}</p>
          <button onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-green-600 rounded">Retry</button>
        </div>
      </div>
    );
  }

  // -----------------------------------------------------
  // RENDER: Main Application
  // -----------------------------------------------------
  return (
    <div className="flex flex-col h-[100dvh] w-full bg-gradient-to-br from-white to-slate-50 overflow-hidden">
      
      {/* --- ADDED: SEO HELMET BLOCK --- */}
      <Helmet>
        <title>Book a Cleaning Service Online | D Deep Cleaning Services Manchester</title>
        <meta name="description" content="Book a professional cleaning service online in Manchester. Choose deep clean, end of tenancy, carpet or appliance cleaning, see live prices and secure your slot instantly with D Deep Cleaning Services." />
        <meta name="keywords" content="book cleaning service Manchester, online cleaning booking, end of tenancy cleaning Manchester, deep clean Manchester, carpet cleaning Manchester" />
        <meta property="og:title" content="Book a Cleaning Service Online | D Deep Cleaning Services Manchester" />
        <meta property="og:description" content="Book your professional cleaning service in Manchester instantly with real-time availability and transparent pricing." />
        <meta property="og:image" content="https://api.ddeepcleaningservices.com/logo.png" />
        <meta property="og:url" content="https://api.ddeepcleaningservices.com/form" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Book a Cleaning Service Online | D Deep Cleaning Services Manchester" />
        <meta name="twitter:description" content="Instant online booking for professional cleaning in Manchester." />
        <link rel="canonical" href="https://api.ddeepcleaningservices.com/form" />
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json">
          {JSON.stringify(bookingSchema)}
        </script>
      </Helmet>
      {/* ------------------------------- */}

      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto custom-scrollbar relative">
        {/* Tighter Header Padding */}
        <header className="pt-4 pb-3 px-4 sm:px-6 lg:px-8 bg-white/90 backdrop-blur-md border-b border-slate-200">
          <div className="max-w-3xl mx-auto w-full">
            <h1 className="text-lg sm:text-xl font-extrabold text-green-700 text-center tracking-wide">
              Book a Cleaning Service Online in Manchester
            </h1>
            <p className="text-slate-600 text-center text-[11px] sm:text-xs mt-1 mb-3">Step-by-step booking with instant pricing</p>
            <StepIndicator step={step} stepsOrder={stepsOrder} />
            {error && (
              <div className="mt-3 bg-red-50 border border-red-300 text-red-700 px-3 py-2 rounded-lg text-center shadow-sm" role="alert">
                <p className="font-semibold text-xs sm:text-sm">{error}</p>
              </div>
            )}
          </div>
        </header>

        {/* Tighter Main Layout Padding */}
        <main className="p-3 sm:p-4 lg:p-6">
          <div className="max-w-3xl mx-auto w-full pb-2">
            <WizardSteps
              step={step} service={service} setService={setService}
              selectedAreas={selectedAreas} setSelectedAreas={setSelectedAreas}
              quantities={quantities} setQuantities={setQuantities}
              carpets={carpets} setCarpets={setCarpets}
              appliances={appliances} setAppliances={setAppliances}
              details={details} setDetails={setDetails}
              discountCode={discountCode} setDiscountCode={setDiscountCode}
              totalQuote={finalTotal} setCanProceed={setCanProceed}
              handleSubmit={handleSubmit}
              blockedDates={blockedDates} partiallyBlockedSlots={partiallyBlockedSlots}
              cleaningServices={cleaningServices}
              areasServices={areasServices}
              carpetsServices={carpetsServices}
              appliancesServices={appliancesServices}
              allAreas={allAreas}
              loading={loading}
            />
          </div>
        </main>
      </div>


      {/* Tighter Footer Padding */}
      <footer className="flex-shrink-0 p-3 lg:px-6 bg-white/95 backdrop-blur-md border-t border-slate-200 z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
        <div className="max-w-3xl mx-auto w-full">
          {(step === 8 || step === 9) && !details.payment_method && showPaymentHint && (
            <p role="alert" className="mt-2 text-sm text-red-600 text-center">
              Please select a payment method to continue
            </p>
          )}
          {step === 6 && (!details.furnished_status || !details.parking || !details.biohazard) && showPropertyHint && (
            <p role="alert" className="mt-2 text-sm text-red-600 text-center">
              Please complete the Property Specifics section (furnished status, parking, and biohazard) to continue
            </p>
          )}
          <WizardNavigation step={step} stepsOrder={stepsOrder} canProceed={canProceed} details={details} goNext={goNext} goPrev={goPrev} resetAll={resetAll} loading={loading} requiredPropertyComplete={Boolean(details.furnished_status && details.parking && details.biohazard)} />
        </div>
      </footer>
      {/* Customer support / contact strip */}
      <div className="flex-shrink-0 px-3 sm:px-4 lg:px-6 py-1.5 sm:py-2 bg-white border-t border-slate-200">
        <div className="max-w-3xl mx-auto w-full">
          <p className="text-center text-[11px] sm:text-xs font-semibold text-slate-600 mb-0.5 sm:mb-1">Customer support — need help? Contact us</p>
          <div className="flex flex-nowrap gap-1.5 sm:gap-2 justify-center items-center">
            <a
              href="mailto:clean@ddeepcleaningservices.com"
              aria-label="Email us at clean@ddeepcleaningservices.com"
              className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-1 px-2.5 sm:px-3 rounded-md border border-slate-300 min-h-[36px] min-w-[36px] text-xs transition-colors"
            >
              <span aria-hidden="true" className="text-sm sm:text-sm">✉️</span>
              <span className="hidden sm:inline">Email us</span>
            </a>
            <a
              href="https://wa.me/447459416262"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp at 07459 416262"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-semibold py-1 px-2.5 sm:px-3 rounded-md min-h-[36px] min-w-[36px] text-xs transition-colors"
            >
              <span aria-hidden="true" className="text-sm sm:text-sm">💬</span>
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
            <a
              href="tel:+447459416262"
              aria-label="Call us at 07459 416262"
              className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-1 px-2.5 sm:px-3 rounded-md min-h-[36px] min-w-[36px] text-xs transition-colors"
            >
              <span aria-hidden="true" className="text-sm sm:text-sm">📞</span>
              <span className="hidden sm:inline">Call us</span>
            </a>
          </div>
        </div>
      </div>
      <BookingSuccessModal show={showSuccess} onClose={() => setShowSuccess(false)} type="quote" />
    </div>
  );
}
