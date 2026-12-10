// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { Helmet } from "react-helmet-async";

import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile";
import Blog from "./pages/Blog";
import Logout from "./components/Logout";
import BlogPost from "./pages/BlogPost";

import AreaSelectionPage from "./pages/AreaSelectionPage";
import QuantitySelectionPage from "./pages/QuantitySelectionPage";
import PersonalDetailsPage from "./pages/PersonalDetailsPage";
import ReviewAndSubmit from "./pages/ReviewAndSubmit";
import BookingWizard from "./pages/BookingWizard";
import PerfumeAnalyticsDashboard from "./pages/Dashboard";
import ManVanAnalyticsDashboard from "./pages/ManVanAnalyticsDashboard";
import QuoteCheckout from "./pages/QuoteCheckout";

import {
  About,
  Contact,
  Feedbacks,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
} from "./components";

// Optional: Register wrapper that clears any existing tokens
function RegisterAndLogout() {
  localStorage.clear(); // Clear token if someone manually goes to /register
  return <Register />;
}

function Home() {
  const [showContact, setShowContact] = useState(false);

  return (
    <div className="relative z-0 bg-primary min-h-screen text-white">

      {/* SEO HELMET BLOCK (homepage specific) */}
      <Helmet>
        <title>Instant Cleaning Quote in Manchester | D Deep Cleaning Services</title>
        <meta name="description" content="Get an instant cleaning quote in Manchester from D Deep Cleaning Services. Transparent fixed prices, DBS-checked cleaners, book online in 60 seconds." />
        <meta property="og:title" content="Instant Cleaning Quote in Manchester | D Deep Cleaning Services" />
        <meta property="og:description" content="Get an instant cleaning quote in Manchester from D Deep Cleaning Services. Transparent fixed prices, DBS-checked cleaners, book online in 60 seconds." />
        <meta property="og:image" content="https://www.ddeepcleaningservices.com/logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://api.ddeepcleaningservices.com/" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://api.ddeepcleaningservices.com/" />
        <meta name="robots" content="index, follow" />
        <script type="application/ld+json">
          {JSON.stringify({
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
                "@type": "FAQPage",
                "mainEntity": [
                  { "@type": "Question", "name": "How much does a cleaning service cost in Manchester?", "acceptedAnswer": { "@type": "Answer", "text": "Fixed prices start from £100 for a 1-bedroom clean, £140 for 2 bedrooms, £180 for 3 bedrooms and £230 for 4+ bedrooms. The price is confirmed instantly when you complete the online quote wizard." } },
                  { "@type": "Question", "name": "How quickly can I get an instant cleaning quote?", "acceptedAnswer": { "@type": "Answer", "text": "In about 60 seconds. Choose your property size and service type in the online wizard and your fixed price is shown immediately — no waiting for a callback." } },
                  { "@type": "Question", "name": "Are your cleaners DBS-checked?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Every cleaner is DBS-checked, fully insured and briefed on our quality checklist before arriving at your property." } },
                  { "@type": "Question", "name": "Which areas of Manchester do you cover?", "acceptedAnswer": { "@type": "Answer", "text": "We cover Manchester city centre, Salford, Stockport, Didsbury, Chorlton, Sale, Altrincham, Oldham, Rochdale, Bolton and surrounding Greater Manchester areas." } },
                  { "@type": "Question", "name": "Do you offer end of tenancy cleaning?", "acceptedAnswer": { "@type": "Answer", "text": "Yes. Our end of tenancy deep clean is designed to meet letting-agent check-out standards, covering kitchens, bathrooms, appliances, skirting boards and inside cupboards." } }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://api.ddeepcleaningservices.com/" },
                  { "@type": "ListItem", "position": 2, "name": "Instant Cleaning Quote Manchester", "item": "https://api.ddeepcleaningservices.com/form" }
                ]
              }
            ]
          })}
        </script>
      </Helmet>

      {/* Top Section: Selection Menu */}
      <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center min-h-[80vh] flex flex-col items-center justify-center pb-20 pt-24">

        {!showContact ? (
          <>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-center px-4">
              What type of service do you need?
            </h1>

            <div className="flex flex-col items-center mb-10 px-4">
              <Link
                to="/form"
                className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-semibold text-base lg:text-lg tracking-wide py-3 px-8 rounded-xl shadow-lg min-h-[44px] transition-colors"
                aria-label="Get an instant cleaning quote in Manchester"
              >
                Get an instant cleaning quote
              </Link>
              <p className="text-slate-300 text-sm mt-3 text-center">
                Fixed prices from £100 · DBS-checked cleaners · Manchester &amp; the North West
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl px-4 sm:px-6 w-full items-stretch">
              {/* Option 1: Domestic -> Links to /form */}
              <Link
                to="/form"
                className="group w-full h-full bg-white border-[2px] border-green-600 hover:bg-green-600/10 transition-all duration-300 rounded-2xl p-6 lg:p-8 flex flex-col justify-between text-left cursor-pointer shadow-sm hover:shadow-lg"
              >
                <div className="w-full">
                  <h2 className="text-xl lg:text-2xl font-bold tracking-tight leading-snug mb-4 text-white break-words">Domestic Cleaning</h2>
                  <ul className="text-slate-600 text-sm lg:text-base leading-relaxed list-disc list-inside marker:text-green-600 space-y-2">
                    <li>Home/House Cleaning services</li>
                    <li>Carpet Cleaning</li>
                    <li>Appliances Cleaning</li>
                  </ul>
                </div>
                <div className="mt-6 w-full">
                  <span className="inline-flex items-center justify-center bg-green-600 text-white font-semibold text-sm lg:text-base tracking-wide py-3 px-6 rounded-xl shadow-md w-full min-h-[44px]">
                    Book Now
                  </span>
                </div>
              </Link>

              {/* Option 2: Commercial -> Shows Contact */}
              <div
                onClick={() => setShowContact(true)}
                className="group w-full h-full bg-white border-[2px] border-[#00C6FF] hover:bg-[#00C6FF]/10 transition-all duration-300 rounded-2xl p-6 lg:p-8 flex flex-col justify-between text-left cursor-pointer shadow-[0_0_20px_rgba(0,198,255,0.15)] hover:shadow-[0_0_30px_rgba(0,198,255,0.4)]"
              >
                <div className="w-full">
                  <h2 className="text-xl lg:text-2xl font-bold tracking-tight leading-snug mb-4 text-white break-words">Commercial Cleaning</h2>
                  <ul className="text-slate-600 text-sm lg:text-base leading-relaxed list-disc list-inside marker:text-[#00C6FF] space-y-2">
                    <li>Commercial & Offices</li>
                    <li>Bars & Restaurants</li>
                    <li>Retail Spaces</li>
                  </ul>
                </div>
                <div className="mt-6 w-full">
                  <span className="inline-flex items-center justify-center bg-[#00C6FF] text-white font-semibold text-sm lg:text-base tracking-wide py-3 px-6 rounded-xl shadow-md w-full min-h-[44px]">
                    Get a Quote
                  </span>
                </div>
              </div>

              {/* Option 3: Additional Services -> Shows Contact */}
              <div
                onClick={() => setShowContact(true)}
                className="group w-full h-full bg-white border-[2px] border-[#10B981] hover:bg-[#10B981]/10 transition-all duration-300 rounded-2xl p-6 lg:p-8 flex flex-col justify-between text-left cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.15)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)]"
              >
                <div className="w-full">
                  <h2 className="text-xl lg:text-2xl font-bold tracking-tight leading-snug mb-4 text-white break-words">Additional Services</h2>
                  <ul className="text-slate-600 text-sm lg:text-base leading-relaxed list-disc list-inside marker:text-[#10B981] space-y-2">
                    <li>Man and Van</li>
                    <li>Rubbish Removal</li>
                    <li>Other inquiries</li>
                  </ul>
                </div>
                <div className="mt-6 w-full">
                  <span className="inline-flex items-center justify-center bg-[#10B981] text-white font-semibold text-sm lg:text-base tracking-wide py-3 px-6 rounded-xl shadow-md w-full min-h-[44px]">
                    Get a Quote
                  </span>
                </div>
              </div>
            </div>

            {/* Internal links to Manchester service pages + quote wizard */}
            <nav aria-label="Manchester cleaning services" className="mt-12 max-w-6xl px-4 sm:px-6 w-full">
              <h2 className="text-lg font-semibold text-white mb-4 text-center">Popular Manchester cleaning services</h2>
              <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-slate-300">
                <li><Link className="hover:text-green-400 underline" to="/form">Instant cleaning quote Manchester</Link></li>
                <li><a className="hover:text-green-400 underline" href="https://www.ddeepcleaningservices.com/services/end-of-tenancy-cleaning/manchester">End of tenancy cleaning Manchester</a></li>
                <li><a className="hover:text-green-400 underline" href="https://www.ddeepcleaningservices.com/services/deep-cleaning/manchester">Deep cleaning Manchester</a></li>
                <li><a className="hover:text-green-400 underline" href="https://www.ddeepcleaningservices.com/services/regular-domestic-cleaning/manchester">Regular domestic cleaning Manchester</a></li>
                <li><a className="hover:text-green-400 underline" href="https://www.ddeepcleaningservices.com/services/carpet-cleaning/manchester">Carpet cleaning Manchester</a></li>
                <li><a className="hover:text-green-400 underline" href="https://www.ddeepcleaningservices.com/services/oven-cleaning/manchester">Oven cleaning Manchester</a></li>
                <li><a className="hover:text-green-400 underline" href="https://www.ddeepcleaningservices.com/services/office-cleaning/manchester">Office cleaning Manchester</a></li>
              </ul>
            </nav>

            {/* SEO CONTENT: services, coverage, pricing, FAQ */}
            <section aria-labelledby="services-heading" className="mt-16 max-w-6xl px-4 sm:px-6 w-full">
              <h2 id="services-heading" className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">Cleaning services we provide in Manchester</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-slate-300 text-sm lg:text-base leading-relaxed">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Regular domestic cleaning</h3>
                  <p>Weekly, fortnightly or one-off home cleaning for houses and flats across Manchester. We dust, vacuum, mop, wipe kitchen surfaces and sanitise bathrooms — using your preferred products or ours.</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Deep cleaning</h3>
                  <p>A top-to-bottom deep clean for homes that need a reset: inside appliances, skirting boards, limescale removal, behind furniture and detailed bathroom descaling. Ideal before moving in or after a renovation.</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">End of tenancy cleaning</h3>
                  <p>Check-out standard cleaning designed for letting agents and landlords. Kitchens, ovens, bathrooms, cupboards, windows and floors are cleaned to help you secure your deposit back.</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Commercial &amp; office cleaning</h3>
                  <p>Reliable contract cleaning for offices, bars, restaurants and retail spaces in Manchester. Flexible out-of-hours scheduling so your business is spotless before staff and customers arrive.</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Carpet &amp; appliance cleaning</h3>
                  <p>Hot-water extraction carpet cleaning and deep cleans for ovens, hobs, fridges and washing machines — add these to any domestic or end of tenancy booking.</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Man &amp; van and rubbish removal</h3>
                  <p>House moves, single-item collections and full rubbish clearances across Greater Manchester, booked through the same instant quote flow.</p>
                </div>
              </div>
            </section>

            <section aria-labelledby="coverage-heading" className="mt-16 max-w-6xl px-4 sm:px-6 w-full">
              <h2 id="coverage-heading" className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">Areas we cover across Manchester</h2>
              <p className="text-slate-300 text-sm lg:text-base text-center mb-4">Our cleaners serve Manchester city centre and the surrounding Greater Manchester boroughs, including:</p>
              <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-slate-300">
                <li>Manchester City Centre</li><li>Salford</li><li>Stockport</li><li>Didsbury</li><li>Chorlton</li><li>Sale</li><li>Altrincham</li><li>Trafford</li><li>Oldham</li><li>Rochdale</li><li>Bolton</li><li>Bury</li><li>Wigan</li><li>Tameside</li>
              </ul>
            </section>

            <section aria-labelledby="pricing-heading" className="mt-16 max-w-6xl px-4 sm:px-6 w-full">
              <h2 id="pricing-heading" className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">Transparent cleaning prices</h2>
              <p className="text-slate-300 text-sm lg:text-base text-center mb-6">Fixed prices confirmed instantly — no hidden call-out fees.</p>
              <div className="overflow-x-auto">
                <table className="mx-auto w-full max-w-2xl text-left text-sm lg:text-base text-slate-200 border border-white/10 rounded-xl overflow-hidden">
                  <thead className="bg-white/5 text-white">
                    <tr><th className="px-4 py-3 font-semibold">Property size</th><th className="px-4 py-3 font-semibold">From</th></tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-white/10"><td className="px-4 py-3">1 bedroom</td><td className="px-4 py-3">£100</td></tr>
                    <tr className="border-t border-white/10"><td className="px-4 py-3">2 bedrooms</td><td className="px-4 py-3">£140</td></tr>
                    <tr className="border-t border-white/10"><td className="px-4 py-3">3 bedrooms</td><td className="px-4 py-3">£180</td></tr>
                    <tr className="border-t border-white/10"><td className="px-4 py-3">4+ bedrooms</td><td className="px-4 py-3">£230</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="text-center mt-6">
                <Link to="/form" className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-xl shadow-lg min-h-[44px] transition-colors">Get your exact price in 60 seconds</Link>
              </p>
            </section>

            <section aria-labelledby="faq-heading" className="mt-16 mb-16 max-w-4xl px-4 sm:px-6 w-full">
              <h2 id="faq-heading" className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">Frequently asked questions</h2>
              <div className="space-y-4 text-slate-300 text-sm lg:text-base">
                <div>
                  <h3 className="text-white font-semibold">How much does a cleaning service cost in Manchester?</h3>
                  <p>Fixed prices start from £100 for a 1-bedroom clean, £140 for 2 bedrooms, £180 for 3 bedrooms and £230 for 4+ bedrooms. The price is confirmed instantly when you complete the online quote wizard.</p>
                </div>
                <div>
                  <h3 className="text-white font-semibold">How quickly can I get an instant cleaning quote?</h3>
                  <p>In about 60 seconds. Choose your property size and service type in the online wizard and your fixed price is shown immediately — no waiting for a callback.</p>
                </div>
                <div>
                  <h3 className="text-white font-semibold">Are your cleaners DBS-checked?</h3>
                  <p>Yes. Every cleaner is DBS-checked, fully insured and briefed on our quality checklist before arriving at your property.</p>
                </div>
                <div>
                  <h3 className="text-white font-semibold">Which areas of Manchester do you cover?</h3>
                  <p>We cover Manchester city centre, Salford, Stockport, Didsbury, Chorlton, Sale, Altrincham, Oldham, Rochdale, Bolton and surrounding Greater Manchester areas.</p>
                </div>
                <div>
                  <h3 className="text-white font-semibold">Do you offer end of tenancy cleaning?</h3>
                  <p>Yes. Our end of tenancy deep clean is designed to meet letting-agent check-out standards, covering kitchens, bathrooms, appliances, skirting boards and inside cupboards.</p>
                </div>
              </div>
            </section>

            {/* Customer support / contact strip */}
            <section aria-labelledby="support-heading" className="mt-12 mb-16 max-w-4xl px-4 sm:px-6 w-full">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 sm:p-8 text-center">
                <h2 id="support-heading" className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1 sm:mb-2">Customer support</h2>
                <p className="text-slate-300 text-xs sm:text-sm lg:text-base mb-4 sm:mb-6">Need help? Contact support by email, WhatsApp or phone.</p>
                <div className="flex flex-nowrap gap-2 sm:gap-4 justify-center items-center">
                  <a
                    href="mailto:clean@ddeepcleaningservices.com"
                    aria-label="Email us at clean@ddeepcleaningservices.com"
                    className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-3 sm:px-6 rounded-xl border border-white/20 min-h-[44px] min-w-[44px] transition-colors"
                  >
                    <span aria-hidden="true" className="text-lg sm:text-base">✉️</span>
                    <span className="hidden sm:inline">Email us</span>
                  </a>
                  <a
                    href="https://wa.me/447459416262"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with us on WhatsApp at 07459 416262"
                    className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] text-white font-semibold py-3 px-3 sm:px-6 rounded-xl min-h-[44px] min-w-[44px] transition-colors"
                  >
                    <span aria-hidden="true" className="text-lg sm:text-base">💬</span>
                    <span className="hidden sm:inline">WhatsApp</span>
                  </a>
                  <a
                    href="tel:+447459416262"
                    aria-label="Call us at 07459 416262"
                    className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-3 sm:px-6 rounded-xl min-h-[44px] min-w-[44px] transition-colors"
                  >
                    <span aria-hidden="true" className="text-lg sm:text-base">📞</span>
                    <span className="hidden sm:inline">Call us</span>
                  </a>
                </div>
              </div>
            </section>
          </>
        ) : (
          /* Contact Section - Replaces the cards entirely when shown */
          <div className="w-full max-w-6xl px-4 flex flex-col items-center">
            <button
              onClick={() => setShowContact(false)}
              className="self-start mb-6 text-slate-600 hover:text-white flex items-center gap-2 transition-colors text-lg font-bold bg-white/5 px-6 py-2 rounded-full border border-white/10 shadow-lg hover:bg-white/10 z-10"
            >
              ← Back to Services
            </button>

            <div className="relative z-0 w-full bg-[#100d25] rounded-3xl border border-white/10 overflow-hidden shadow-2xl">
              <Contact />
              <StarsCanvas />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const App = () => {
  // State for the multi-page form
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [details, setDetails] = useState({ name: "", email: "", phone: "" });

  return (
    <>
      {/* ✅ GLOBAL UMAMI ANALYTICS (loads on every page) */}
      <Helmet>
        <script
          defer
          src="https://analytics.ddeepcleaningservices.com/script.js"
          data-website-id="827c5bef-c752-4fb1-85eb-b0b864319b6a"
        />
      </Helmet>

      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Public + Home */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<RegisterAndLogout />} />
            <Route path="/logout" element={<Logout />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/blog/:id" element={<BlogPost />} />

            {/* Multi-Page Form Routes */}
            <Route
              path="/form/areass"
              element={
                <AreaSelectionPage
                  selectedAreas={selectedAreas}
                  setSelectedAreas={setSelectedAreas}
                />
              }
            />
            <Route
              path="/form/quantities"
              element={
                <QuantitySelectionPage
                  selectedAreas={selectedAreas}
                  quantities={quantities}
                  setQuantities={setQuantities}
                />
              }
            />

            <Route
              path="/form/details"
              element={
                <PersonalDetailsPage
                  details={details}
                  setDetails={setDetails}
                />
              }
            />

            <Route
              path="/form/submit"
              element={
                <ReviewAndSubmit
                  selectedAreas={selectedAreas}
                  quantities={quantities}
                  details={details}
                />
              }
            />

            <Route path="/form" element={<BookingWizard />} />
            <Route path="/dashboard" element={<PerfumeAnalyticsDashboard />} />
            <Route path="/manvan" element={<ManVanAnalyticsDashboard />} />
            <Route path="/booking" element={<QuoteCheckout />} />

            {/* Protected Routes */}
            <Route path="/profile" element={
              <ProtectedRoute>
                <Navbar />
                <Profile />
              </ProtectedRoute>
            } />

            <Route path="/blog" element={
              <ProtectedRoute>
                <div className="bg-primary z-0 min-h-screen text-white">
                  <Navbar />
                  <Blog />
                </div>
              </ProtectedRoute>
            } />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
};

export default App;
