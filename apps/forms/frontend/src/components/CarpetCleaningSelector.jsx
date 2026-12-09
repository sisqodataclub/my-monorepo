// src/components/CarpetCleaningSelector.jsx
import React from "react";
import { motion } from "framer-motion";
import GlassLayout from "./ui/GlassLayout";

const Counter = ({ value, onChange }) => {
  const minus = () => onChange(Math.max(0, value - 1));
  const plus = () => onChange(value + 1);
  return (
    <div className="flex items-center gap-2">
      <button onClick={minus} className="px-3 py-1 bg-slate-100 rounded text-lg font-bold text-slate-900 hover:bg-slate-200 transition">–</button>
      <span className="w-6 text-center text-lg font-semibold">{value}</span>
      <button onClick={plus} className="px-3 py-1 bg-green-600 text-slate-900 rounded text-lg font-bold hover:bg-green-600 transition">+</button>
    </div>
  );
};

const CleaningSelector = ({ values, setValues, carpetsServices }) => {
  const updateValue = (serviceId, newValue) => {
    setValues((prev) => ({
      ...prev,
      [serviceId]: newValue,
    }));
  };

  return (
    <GlassLayout
      title="Carpet & Upholstery Cleaning"
      subtitle="Select quantities where required. Leave blank if not applicable."
    >
      <div className="flex flex-col gap-4">
        {carpetsServices.map((service) => {
          const count = values[service.id] || 0;
          const active = count > 0;
          const glowOpacity = Math.min(0.05 + count * 0.05, 0.35);
          const glowBlur = 6 + count * 4;
          return (
            <motion.div
              key={service.id}
              whileHover={{ scale: 1.02 }}
              className={`relative flex items-center justify-between p-4 rounded-xl border transition-all ${
                active
                  ? "bg-green-600 border-green-500 text-slate-900 shadow-lg"
                  : "bg-white border-slate-300 text-slate-800 hover:bg-slate-100"
              }`}
            >
              <div className="flex flex-col">
                <span className="font-medium leading-snug">{service.name}</span>
              </div>
              <Counter value={count} onChange={(v) => updateValue(service.id, v)} />
              {active && (
                <div
                  className="absolute inset-0 rounded-xl pointer-events-none"
                  style={{
                    backgroundColor: `rgba(59, 130, 246, ${glowOpacity})`,
                    filter: `blur(${glowBlur}px)`,
                  }}
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </GlassLayout>
  );
};

export default CleaningSelector;
