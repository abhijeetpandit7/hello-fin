'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ActionCardProps {
  title: string;
  description: string;
  value: number;
  type: 'currency' | 'percent';
  onChange: (value: number) => void;
}

export const ActionCard: React.FC<ActionCardProps> = ({
  title,
  description,
  value,
  type,
  onChange,
}) => {
  const [displayValue, setDisplayValue] = useState('');

  useEffect(() => {
    if (type === 'currency') {
      setDisplayValue(`$${value.toLocaleString()}`);
    } else {
      setDisplayValue(`${value}%`);
    }
  }, [value, type]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9.]/g, '');
    const num = parseFloat(raw) || 0;
    
    // Immediate formatting logic for the display
    if (type === 'currency') {
        setDisplayValue(`$${num.toLocaleString()}`);
    } else {
        setDisplayValue(`${num}%`);
    }
    
    onChange(num);
  };

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="p-8 bg-white rounded-[2rem] border border-sand-dark shadow-sm dark:bg-slate-800 dark:border-slate-700 transition-shadow hover:shadow-xl group"
    >
      <div className="flex flex-col gap-1 mb-6">
        <h3 className="text-xl font-bold text-slate-text dark:text-white group-hover:text-ocean-dark transition-colors">
          {title}
        </h3>
        <p className="text-sm text-slate-muted italic">
          {description}
        </p>
      </div>
      
      <div className="relative">
        <input
          type="text"
          value={displayValue}
          onChange={handleInputChange}
          className="w-full text-4xl font-extrabold bg-transparent border-none focus:ring-0 p-0 text-slate-text dark:text-white placeholder:text-sand-dark"
          placeholder={type === 'currency' ? '$0' : '0%'}
        />
        <motion.div 
          className="absolute bottom-[-8px] left-0 h-1 bg-mint-dark/30 rounded-full"
          initial={{ width: 0 }}
          whileFocus={{ width: '100%' }}
          animate={{ width: displayValue ? '40%' : '0%' }}
        />
      </div>
    </motion.div>
  );
};
