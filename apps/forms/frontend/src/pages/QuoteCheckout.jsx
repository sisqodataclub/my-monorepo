// src/pages/QuoteCheckout.jsx
import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import api from "../api";
import GlassLayout from "../components/ui/GlassLayout";
import BookingDatePicker from "../components/ui/BookingDatePicker";
import TimeSlotSelector from "../components/ui/TimeSlotSelector";

const BRAND_GREEN = "#16a34a";

function TrustBadge({ label, icon }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2">
      <span className="text-green-700" aria-hidden="true">{icon}</span>
      <span className="text-sm font-semibold text-green-900">{label}</span>
    </div>
  );
}

export default function QuoteCheckout() {
  const [searchParams] = useSearchParams();
  const quoteId = searchParams.get("quote_id");
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [justConfirmed, setJustConfirmed] = useState(false);
  const [quoteData, setQuoteData] = useState(null);

  const [bookingDate, setBookingDate] = useState("");
  const [timeslot, setTimeslot] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [blockedDates, setBlockedDates] = useState([]);
  const [partiallyBlockedSlots, setPartiallyBlockedSlots] = useState({});
  const [address, setAddress] = useState("");
  const [postcode, setPostcode] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (!quoteId) {
      setError("No quote ID provided.");
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const quoteRes = await api.get(`/api/cleaning-bookings/${quoteId}/`);
        const data = quoteRes.data;
        if (!data || typeof data !== "object") {
          setError("Could not load your quote. Please try again.");
          setLoading(false);
          return;
        }
        setQuoteData(data);
        setBookingDate(data.selected_datetime?.booking_date || "");
        setTimeslot(data.selected_datetime?.timeslot || "");
        setPaymentMethod(data.payment_method === "card" ? "" : (data.payment_method || ""));
        setAddress(data.property_details?.address || "");
        setPostcode(data.property_details?.postcode || "");
        setPhone(data.phone || "");
      } catch (err) {
        console.error(err);
        const status = err.response?.status;
        if (status === 404) {
          setError("This quote could not be found. Please request a new quote.");
        } else {
          setError("Could not load your quote. Please try again.");
        }
        setLoading(false);
        return;
      }

      try {
        const [blockedRes, partialRes] = await Promise.all([
          api.get("/api/cleaning-bookings/blocked-dates/"),
          api.get("/api/cleaning-bookings/partially-blocked-slots/"),
        ]);
        setBlockedDates(blockedRes.data || []);
        setPartiallyBlockedSlots(partialRes.data || {});
      } catch (err) {
        console.warn("Could not load blocked dates:", err);
      }

      setLoading(false);
    };

    fetchData();
  }, [quoteId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!bookingDate || !timeslot || !paymentMethod || !address || !postcode || !phone) {
      setError("Please fill in all required fields to confirm your booking.");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await api.patch(`/api/cleaning-bookings/${quoteId}/`, {
        status: "confirmed",
        booking_date: bookingDate,
        timeslot,
        payment_method: paymentMethod,
        property_details: { address, postcode },
        phone,
      });
      setJustConfirmed(true);
      setQuoteData((prev) => ({ ...prev, status: "confirmed" }));
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error(err);
      setError("Could not confirm your booking. Please try again or contact us below.");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setSubmitting(false);
    }
  };

  const pageTitle = "Booking Confirmation | D Deep Cleaning Services";

  if (loading) {
    return (
      <>
        <Helmet><title>{pageTitle}</title></Helmet>
        <GlassLayout>
          <div className="max-w-3xl mx-auto px-4 py-16 text-center">
            <div className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
            <p className="mt-4 text-slate-700 font-medium">Loading your booking…</p>
          </div>
        </GlassLayout>
      </>
    );
  }

  if (error && !quoteData) {
    return (
      <>
        <Helmet><title>{pageTitle}</title></Helmet>
        <GlassLayout>
          <div className="max-w-2xl mx-auto px-4 py-12 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
              <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">We couldn’t load your quote</h1>
            <p className="mt-2 text-slate-700">{error}</p>
            <button
              onClick={() => navigate("/")}
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-green-600 px-6 py-3 text-base font-semibold text-white shadow-md transition-colors hover:bg-green-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
            >
              Back to Home
            </button>
          </div>
        </GlassLayout>
      </>
    );
  }

  if (justConfirmed || quoteData?.status === "confirmed") {
    return (
      <>
        <Helmet><title>{pageTitle}</title></Helmet>
        <GlassLayout>
          <div className="max-w-2xl mx-auto px-4 py-10 sm:py-14">
            <div className="text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
                <svg className="h-9 w-9" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {justConfirmed ? "Booking Confirmed!" : "Booking Already Confirmed"}
              </h1>
              <p className="mt-3 text-base sm:text-lg leading-relaxed text-slate-700">
                {justConfirmed
                  ? "Thank you! Your booking has been confirmed. Please check your email for your booking details and receipt."
                  : "This booking is already secured. Please check your email for the booking details and receipt."}
              </p>
            </div>

            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
              <h2 className="text-base font-semibold text-slate-900">Need help or need to make changes?</h2>
              <div className="mt-3 space-y-3 text-sm sm:text-base">
                <p className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                  <span className="font-medium text-slate-600 sm:min-w-[130px]">Email:</span>
                  <a href="mailto:clean@ddeepcleaningservices.com" className="font-medium text-green-700 underline-offset-2 hover:underline">
                    clean@ddeepcleaningservices.com
                  </a>
                </p>
                <p className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                  <span className="font-medium text-slate-600 sm:min-w-[130px]">Call / WhatsApp:</span>
                  <a href="tel:07459416262" className="font-medium text-green-700 underline-offset-2 hover:underline">
                    07459 416262
                  </a>
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
              <TrustBadge label="DBS-checked" icon="✓" />
              <TrustBadge label="Fully insured" icon="✓" />
              <TrustBadge label="Eco-friendly products" icon="✓" />
            </div>

            <button
              onClick={() => navigate("/")}
              className="mt-8 w-full rounded-xl bg-green-600 px-6 py-4 text-base font-semibold text-white shadow-md transition-colors hover:bg-green-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
            >
              Back to Home
            </button>
          </div>
        </GlassLayout>
      </>
    );
  }

  const displayTotal = parseFloat(quoteData?.total) || 0;

  return (
    <>
      <Helmet><title>{pageTitle}</title></Helmet>
      <GlassLayout>
        <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
          {/* Header */}
          <div className="text-center">
            <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-green-800">
              <span className="h-2 w-2 rounded-full bg-green-600" aria-hidden="true" />
              Almost there
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Confirm Your Booking
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-700">
              Review your details and confirm to lock in your clean. It only takes a moment.
            </p>
          </div>

          {/* Trust signals */}
          <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            <TrustBadge label="DBS-checked cleaners" icon="✓" />
            <TrustBadge label="Fully insured" icon="✓" />
            <TrustBadge label="5-star Google reviews" icon="★" />
            <TrustBadge label="Eco-friendly products" icon="✓" />
          </div>

          {error && (
            <div className="mt-6 rounded-lg border border-red-300 bg-red-50 p-3 text-sm font-medium text-red-800" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-5">
              <div>
                <label className="mb-1 block text-sm font-semibold text-slate-900">Booking Date *</label>
                <div className="rounded-lg border border-slate-300 bg-white p-2">
                  <BookingDatePicker
                    value={bookingDate}
                    onChange={(d) => {
                      setBookingDate(d?.booking_date ?? d);
                      setTimeslot("");
                    }}
                    blockedDates={blockedDates}
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold text-slate-900">Time Slot *</label>
                <div className="rounded-lg border border-slate-300 bg-white p-2">
                  <TimeSlotSelector
                    value={timeslot}
                    onChange={setTimeslot}
                    date={bookingDate}
                    partiallyBlockedSlots={partiallyBlockedSlots}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="paymentMethod" className="mb-1 block text-sm font-semibold text-slate-900">Payment Method *</label>
                <select
                  id="paymentMethod"
                  required
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/30"
                >
                  <option value="">Select…</option>
                  <option value="cash">Cash</option>
                  <option value="bank_transfer">Bank Transfer</option>
                </select>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="address" className="mb-1 block text-sm font-semibold text-slate-900">Address *</label>
                <input
                  id="address"
                  required
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 placeholder:text-slate-400 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/30"
                />
              </div>
              <div>
                <label htmlFor="postcode" className="mb-1 block text-sm font-semibold text-slate-900">Postcode *</label>
                <input
                  id="postcode"
                  required
                  type="text"
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 placeholder:text-slate-400 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/30"
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1 block text-sm font-semibold text-slate-900">Phone *</label>
                <input
                  id="phone"
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900 placeholder:text-slate-400 focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-600/30"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">Estimated total</span>
                  <span className="text-2xl font-extrabold text-slate-900">
                    £{displayTotal.toFixed(2)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">No payment is taken now. You pay after the clean.</p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-4 w-full rounded-xl bg-green-600 px-6 py-4 text-base sm:text-lg font-bold text-white shadow-lg transition-colors hover:bg-green-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                style={{ backgroundColor: submitting ? undefined : BRAND_GREEN }}
              >
                {submitting ? "Confirming…" : "Confirm Booking"}
              </button>
              <p className="mt-3 text-center text-xs text-slate-600">
                By confirming, you agree to our terms of service. Need help? Call{' '}
                <a href="tel:07459416262" className="font-semibold text-slate-800 underline">07459 416262</a>{' '}
                or email{' '}
                <a href="mailto:clean@ddeepcleaningservices.com" className="font-semibold text-slate-800 underline">clean@ddeepcleaningservices.com</a>{' '}
                — D Deep Cleaning Services.
              </p>
            </div>
          </form>
        </div>
      </GlassLayout>
    </>
  );
}
