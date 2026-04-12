'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ChoiceToggleProps {
  label: string;
  options: [string, string];
  value: string;
  onChange: (value: string) => void;
}

export const ChoiceToggle: React.FC<ChoiceToggleProps> = ({
  label,
  options,
  value,
  onChange,
}) => {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs font-semibold text-slate-muted uppercase tracking-widest pl-1">
        {label}
      </span>
      <div className="relative flex p-1 bg-sand-dark/30 rounded-2xl dark:bg-slate-900/50 backdrop-blur-sm">
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onChange(option)}
            className={cn(
              "relative flex-1 py-4 text-sm font-bold transition-colors duration-200 z-10 rounded-xl",
              value === option 
                ? "text-slate-text dark:text-white" 
                : "text-slate-muted hover:text-slate-text dark:hover:text-slate-200"
            )}
          >
            {value === option && (
              <motion.div
                layoutId="active-toggle"
                className="absolute inset-0 bg-white shadow-md rounded-xl z-[-1] dark:bg-slate-700"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};
