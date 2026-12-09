// src/components/ui/TimeSlotSelector.jsx
import React from "react";

const TIME_SLOTS = [
  "08:00 - 10:00",
  "10:00 - 12:00",
  "12:00 - 14:00",
  "14:00 - 16:00",
  "16:00 - 18:00",
];

const TimeSlotSelector = ({
  value = "",
  onChange,
  required = false,
}) => {
  return (
    <div className="flex flex-col mb-4">
      <label className="text-slate-900 font-medium mb-2">
        Time Slot
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>

      <select
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white text-slate-900 px-4 py-3 rounded-lg border border-slate-300 focus:border-green-500 focus:ring-1 focus:ring-green-500 outline-none"
      >
        <option value="">Select time slot...</option>
        {TIME_SLOTS.map((slot) => (
          <option key={slot} value={slot}>
            {slot}
          </option>
        ))}
      </select>
    </div>
  );
};

export default TimeSlotSelector;
