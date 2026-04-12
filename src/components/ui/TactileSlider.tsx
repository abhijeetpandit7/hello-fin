'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface TactileSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (value: number) => void;
}

export const TactileSlider: React.FC<TactileSliderProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
}) => {
  return (
    <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl shadow-sm border border-sand-dark dark:bg-slate-800 dark:border-slate-700">
      <div className="flex justify-between items-center">
        <label className="text-sm font-medium text-slate-muted uppercase tracking-wider">
          {label}
        </label>
        <motion.span
          key={value}
          initial={{ scale: 1.1, color: '#20c997' }}
          animate={{ scale: 1, color: 'inherit' }}
          className="text-2xl font-bold text-slate-text dark:text-white"
        >
          {unit}{value.toLocaleString()}
        </motion.span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-8 bg-ocean rounded-lg appearance-none cursor-pointer accent-mint-dark dark:bg-slate-700"
      />
      <div className="flex justify-between text-xs text-slate-muted">
        <span>{unit}{min.toLocaleString()}</span>
        <span>{unit}{max.toLocaleString()}</span>
      </div>
    </div>
  );
};
