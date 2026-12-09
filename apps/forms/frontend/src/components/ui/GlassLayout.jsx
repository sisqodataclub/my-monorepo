import React from "react";
import { motion } from "framer-motion";
import { slideIn } from "../../utils/motion";

const GlassLayout = ({ title, subtitle, children }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 bg-white overflow-hidden">
      <motion.div
        variants={slideIn("up", "tween", 0.2, 1)}
        className="relative w-full sm:max-w-xl bg-white rounded-none sm:rounded-3xl px-0 sm:p-8 shadow-none sm:shadow-xl border border-slate-100 z-10"
      >
        {(title || subtitle) && (
          <div className="mb-6 sm:mb-8 text-center">
            {title && (
              <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-slate-900">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-2 text-xs sm:text-base text-slate-600">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {children}
      </motion.div>
    </div>
  );
};

export default GlassLayout;
