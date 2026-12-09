import React from "react";

// Brand-consistent layout wrapper — white card on soft slate background.
const GlassLayout = ({ title, subtitle, children }) => {
  return (
    <div className="relative w-full flex items-start justify-center">
      <div className="w-full bg-white rounded-xl sm:rounded-2xl border border-slate-200 shadow-sm px-4 py-5 sm:p-6">
        {(title || subtitle) && (
          <div className="mb-4 sm:mb-6 text-center">
            {title && (
              <h2 className="text-lg sm:text-2xl font-bold text-slate-900 break-words">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-1 text-xs sm:text-sm text-slate-600 break-words">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </div>
  );
};

export default GlassLayout;
