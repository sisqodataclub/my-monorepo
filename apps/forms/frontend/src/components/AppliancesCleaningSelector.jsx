// src/components/AppliancesCleaningSelector.jsx
import React from "react";
import { motion } from "framer-motion";
import GlassLayout from "./ui/GlassLayout";

const AppliancesCleaningSelector = ({ values, setValues, appliancesServices }) => {
  const updateCount = (id, delta) => {
    setValues((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta),
    }));
  };

  return (
    <GlassLayout
      title="Appliances Cleaning"
      subtitle="Important: Appliances must be emptied for internal cleaning"
    >
      <div className="flex flex-col gap-4">
        {appliancesServices.map((item) => {
          const count = values[item.id] || 0;
          const active = count > 0;
          const glowOpacity = Math.min(0.45, count * 0.1);
          const glowBlur = Math.min(24, count * 6);

          return (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.02 }}
              className={`relative flex items-center justify-between p-4 rounded-xl border transition-all ${
                active
                  ? "bg-green-600 border-green-500 text-slate-900 shadow-lg"
                  : "bg-white border-slate-300 text-slate-800 hover:bg-slate-100"
              }`}
            >
              <div className="flex flex-col">
                <span className="font-medium leading-snug uppercase">{item.name}</span>
              </div>
              <div className="flex items-center gap-3 relative z-10">
                <button
                  onClick={() => updateCount(item.id, -1)}
                  className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-900 font-bold transition-colors"
                >
                  –
                </button>
                <span className="min-w-[24px] text-center text-lg font-semibold">{count}</span>
                <button
                  onClick={() => updateCount(item.id, 1)}
                  className="px-3 py-1 bg-green-600 hover:bg-green-500 rounded-lg text-slate-900 font-bold transition-colors"
                >
                  +
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </GlassLayout>
  );
};

export default AppliancesCleaningSelector;
