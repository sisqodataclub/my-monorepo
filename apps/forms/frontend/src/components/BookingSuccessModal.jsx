// src/components/BookingSuccessModal.jsx
import React from "react";

export default function BookingSuccessModal({ show, onClose, type = "booking", variant = "default" }) {
  if (!show) return null;

  const isQuote = type === "quote";
  const isAlreadyConfirmed = !isQuote && variant === "alreadyConfirmed";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 border border-slate-200">
        {isQuote ? (
          <>
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-4">
              Quote Submitted! 📧
            </h2>
            <p className="text-gray-300 text-center mb-6">
              Check your email – your requested quote has been submitted. We'll get back to you shortly.
            </p>
          </>
        ) : isAlreadyConfirmed ? (
          <>
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-4">
              Booking Already Confirmed
            </h2>
            <p className="text-gray-300 text-center mb-6">
              This booking is already confirmed. No further action is needed.
            </p>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-slate-900 text-center mb-4">
              Booking Confirmed! 🎉
            </h2>
            <p className="text-gray-300 text-center mb-6">
              Your cleaning booking has been successfully submitted. You will receive a confirmation email shortly.
            </p>
          </>
        )}
        <div className="flex flex-col gap-3">
          <a
            href="https://www.ddeepcleaningservices.com/"
            className="w-full text-center bg-green-600 hover:bg-green-500 text-slate-900 font-bold py-3 px-4 rounded-xl transition-colors"
          >
            Return to Homepage
          </a>
          <a
            href="https://api.ddeepcleaningservices.com/form"
            className="w-full text-center bg-green-600 hover:bg-green-500 text-slate-900 font-bold py-3 px-4 rounded-xl transition-colors"
          >
            Make a New Booking
          </a>
        </div>
      </div>
    </div>
  );
}
