// src/components/booking/WizardNavigation.jsx

export default function WizardNavigation({
    step,
    stepsOrder = [],        // 🛡️ safety default
    canProceed = true,      // 🛡️ safety default
    details = {},           // 🛡️ safety default
    goNext,
    goPrev,
    resetAll,
  }) {
    // 🛡️ Guard against undefined stepsOrder
    if (!Array.isArray(stepsOrder) || stepsOrder.length === 0) {
      return null;
    }

    const stepIndex = stepsOrder.indexOf(step);

    const isLast = stepIndex === stepsOrder.length - 1;
    const isSecondLast = stepIndex === stepsOrder.length - 2;

    // 🛡️ Safe access to details fields
    const disabled =
      (step === 2 && !canProceed) ||
      (step === 6 && !details?.furnished_status) ||
      (step === 8 &&
        (!details?.name ||
          !details?.email ||
          /* ✅ Removed !details?.phone so it's no longer mandatory */
          !details?.payment_method));

    return (
      <div className="mt-6 flex justify-between gap-4">
        {/* ⬅ Previous */}
        {stepIndex > 0 && (
          <button
            onClick={goPrev}
            className="bg-green-600 px-4 py-2 rounded-lg text-slate-900"
          >
            ⬅ Previous
          </button>
        )}

        {/* ⟳ Reset */}
        <button
          onClick={resetAll}
          className="bg-amber-500 px-4 py-2 rounded-lg text-slate-900"
        >
          ⟳ Reset
        </button>

        {/* ➡ Next / Book (hide on first + last step) */}
        {stepIndex > 0 && !isLast && (
          <button
            onClick={goNext}
            disabled={disabled}
            className={`px-4 py-2 rounded-lg text-slate-900 transition ${
              disabled
                ? "bg-slate-300 cursor-not-allowed"
                : isSecondLast
                ? "bg-green-600 hover:bg-green-500"
                : "bg-green-600 hover:bg-green-600"
            }`}
          >
            {isSecondLast ? "Email Quote ✔" : "Next ➡"}
          </button>
        )}
      </div>
    );
  }
