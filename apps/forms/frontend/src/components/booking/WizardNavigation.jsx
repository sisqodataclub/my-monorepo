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

    const btnBase = "inline-flex items-center justify-center min-h-[44px] min-w-[44px] px-4 py-2.5 rounded-lg font-semibold text-sm sm:text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 whitespace-nowrap";

    return (
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        {/* ⬅ Previous */}
        {stepIndex > 0 ? (
          <button
            onClick={goPrev}
            className={`${btnBase} bg-white border border-slate-300 text-slate-700 hover:bg-slate-50`}
          >
            ← Previous
          </button>
        ) : (
          <span className="hidden sm:inline-block" aria-hidden="true" />
        )}

        {/* ⟳ Reset */}
        <button
          onClick={resetAll}
          className={`${btnBase} bg-white border border-amber-400 text-amber-700 hover:bg-amber-50`}
        >
          ⟳ Reset
        </button>

        {/* ➡ Next / Book (hide on first + last step) */}
        {stepIndex > 0 && !isLast && (
          <button
            onClick={goNext}
            disabled={disabled}
            className={`${btnBase} ${
              disabled
                ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 text-white shadow-sm"
            }`}
          >
            {isSecondLast ? "Email Quote ✓" : "Next →"}
          </button>
        )}
      </div>
    );
  }
