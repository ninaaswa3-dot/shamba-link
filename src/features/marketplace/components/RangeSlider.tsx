import React from 'react';

interface RangeSliderProps {
  min: string;
  max: string;
  onMinChange: (val: string) => void;
  onMaxChange: (val: string) => void;
}

export const RangeSlider: React.FC<RangeSliderProps> = ({ min, max, onMinChange, onMaxChange }) => {
  return (
    <div className="flex items-center space-x-2 bg-gray-50 dark:bg-[#181310]/50 border border-gray-200 dark:border-white/5 rounded-xl px-3 py-2">
      <input
        type="number"
        placeholder="Min KES"
        value={min}
        onChange={(e) => onMinChange(e.target.value)}
        className="w-1/2 bg-transparent text-xs text-gray-900 dark:text-white outline-none font-bold text-center placeholder:text-gray-400 h-7"
      />
      <span className="text-gray-400 text-xs font-bold">—</span>
      <input
        type="number"
        placeholder="Max KES"
        value={max}
        onChange={(e) => onMaxChange(e.target.value)}
        className="w-1/2 bg-transparent text-xs text-gray-900 dark:text-white outline-none font-bold text-center placeholder:text-gray-400 h-7"
      />
    </div>
  );
};
