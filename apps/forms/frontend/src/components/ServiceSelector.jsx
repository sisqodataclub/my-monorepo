// src/components/ServiceSelector.jsx
import React from "react";
import GlassLayout from "./ui/GlassLayout";

const ServiceSelector = ({ value, setValue, cleaningServices }) => {
  return (
    <GlassLayout
      title="What type of service do you need?"
      subtitle="Select the cleaning service you need to get started."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {cleaningServices.map((service) => {
          const active = value === service.name;
          return (
            <label
              key={service.id}
              className={`relative cursor-pointer select-none min-h-[44px] p-4 sm:p-5 rounded-2xl flex items-start gap-3 transition-all duration-300 ${
                active
                  ? "bg-green-600 text-white shadow-lg ring-2 ring-green-700"
                  : "bg-white text-slate-800 hover:bg-slate-100 shadow-sm ring-1 ring-slate-200"
              }`}
            >
              <div className="flex flex-col flex-1 justify-center">
                <span className="text-sm sm:text-base font-medium leading-snug">{service.name}</span>
              </div>
              <input
                type="radio"
                checked={active}
                onChange={() => setValue(service.name)}
                className="mt-1 w-5 h-5 accent-green-600 relative z-10 shrink-0"
              />
            </label>
          );
        })}
      </div>
    </GlassLayout>
  );
};

export default ServiceSelector;
