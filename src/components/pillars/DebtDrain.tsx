'use client';

import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ActionCard } from '../ui/ActionCard';
import { TactileSlider } from '../ui/TactileSlider';
import { calculateAmortization } from '@/lib/math';
import { useStore } from '@/lib/store';

export const DebtDrain = () => {
  const { totalDebt, setTotalDebt } = useStore();
  const [interestRate, setInterestRate] = React.useState(18);
  const [monthlyPayment, setMonthlyPayment] = React.useState(200);
  const [extraPayment, setExtraPayment] = React.useState(0);

  // Calculate timelines for both scenarios (standard vs. extra)
  const standardTimeline = useMemo(() => 
    calculateAmortization(totalDebt, interestRate, 0, 10), 
    [totalDebt, interestRate]
  );

  const acceleratedTimeline = useMemo(() => 
    calculateAmortization(totalDebt, interestRate, extraPayment, 10), 
    [totalDebt, interestRate, extraPayment]
  );

  const interestSaved = Math.max(0, 
    standardTimeline[standardTimeline.length - 1].totalInterest - 
    acceleratedTimeline[acceleratedTimeline.length - 1].totalInterest
  );

  const monthsSaved = Math.max(0,
    standardTimeline.length * 3 - acceleratedTimeline.length * 3
  );

  const payoffPercentage = (acceleratedTimeline.length / standardTimeline.length) * 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start py-12">
      {/* Left Column: Setup & Play */}
      <div className="space-y-12">
        <div className="space-y-6">
          <h2 className="text-3xl font-black text-slate-text dark:text-white">
            1. The <span className="text-ocean-dark">Debt Drain</span>
          </h2>
          <p className="text-slate-muted">
            Visualize your debt as a full tank of water. Interest adds more water, while payments drain it.
          </p>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ActionCard 
              title="Current Debt"
              description="Principal balance"
              value={totalDebt}
              type="currency"
              onChange={setTotalDebt}
            />
            <ActionCard 
              title="Interest Rate"
              description="Annual APR"
              value={interestRate}
              type="percent"
              onChange={setInterestRate}
            />
          </div>

          <TactileSlider 
            label="Extra Monthly Payment"
            value={extraPayment}
            min={0}
            max={1000}
            step={10}
            unit="$"
            onChange={setExtraPayment}
          />
        </div>

        <AnimatePresence>
          {extraPayment > 0 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="p-6 bg-mint rounded-3xl border border-mint-dark/20 text-center"
            >
              <p className="text-slate-text font-bold text-lg">
                🔥 You just saved <span className="text-mint-dark text-2xl">${Math.round(interestSaved).toLocaleString()}</span> in interest!
              </p>
              <p className="text-sm text-slate-muted">
                And you'll be debt-free {Math.round(monthsSaved / 12)} years sooner.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI Extensions */}
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={async () => {
              const res = await fetch('/api/coach', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ totalDebt, monthlyIncome: 5000 }), // Using placeholder income for now
              });
              const data = await res.json();
              alert(data.advice);
            }}
            className="flex-1 px-6 py-4 bg-white dark:bg-slate-800 border-2 border-ocean-dark/20 rounded-2xl font-bold text-ocean-dark hover:bg-ocean-dark hover:text-white transition-all shadow-sm"
          >
            Help me find $50/mo 🧠
          </button>

          {interestRate > 20 && (
            <button 
              onClick={async () => {
                const res = await fetch('/api/negotiate', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ debt: totalDebt, rate: interestRate }),
                });
                const data = await res.json();
                alert(data.script);
              }}
              className="flex-1 px-6 py-4 bg-white dark:bg-slate-800 border-2 border-mint-dark/20 rounded-2xl font-bold text-mint-dark hover:bg-mint-dark hover:text-white transition-all shadow-sm"
            >
              Lower this rate 📞
            </button>
          )}
        </div>
      </div>

      {/* Right Column: Visual Animation */}
      <div className="relative flex flex-col items-center justify-center min-h-[500px] bg-slate-900/5 dark:bg-slate-900/40 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800 p-8">
        
        {/* The Water Tank */}
        <div className="relative w-48 h-80 bg-white dark:bg-slate-800 border-4 border-slate-700 dark:border-slate-600 rounded-b-3xl overflow-hidden shadow-2xl">
          {/* Water Fill */}
          <motion.div 
            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ocean-dark to-ocean-dark/60"
            initial={{ height: '100%' }}
            animate={{ 
              height: `${Math.max(10, 100 - (extraPayment / (monthlyPayment + extraPayment)) * 80)}%`
            }}
            transition={{ type: "spring", stiffness: 50 }}
          />
          
          {/* Bubbles / Drip Effect */}
          <motion.div 
            className="absolute bottom-4 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white/40"
            animate={{ 
              y: [0, 40],
              opacity: [1, 0],
              scale: [1, 1.5]
            }}
            transition={{ 
              duration: Math.max(0.2, 1 - (extraPayment / 500)), 
              repeat: Infinity, 
              ease: "linear" 
            }}
          />
        </div>

        {/* Drain Label */}
        <div className="mt-8 text-center space-y-2">
            <div className="px-6 py-2 bg-slate-800 text-white rounded-full text-sm font-black uppercase tracking-widest shadow-lg">
                Drain Speed: {extraPayment > 0 ? 'Accelerated' : 'Normal'}
            </div>
            <p className="text-xs text-slate-muted uppercase font-bold tracking-tighter">
                {acceleratedTimeline.length < standardTimeline.length ? 'Drain active. Tank depleting.' : 'Interest trap active.'}
            </p>
        </div>

        {/* Floating Interest Particles (only if rate is high) */}
        {interestRate > 10 && (
            <motion.div 
              className="absolute top-10 right-10 w-12 h-12 text-4xl"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              💸
            </motion.div>
        )}
      </div>
    </div>
  );
};
