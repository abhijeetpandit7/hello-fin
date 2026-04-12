'use client';

import { TactileSlider } from '@/components/ui/TactileSlider';
import { ChoiceToggle } from '@/components/ui/ChoiceToggle';
import { ActionCard } from '@/components/ui/ActionCard';
import { useStore } from '@/lib/store';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Home() {
  const { 
    totalDebt, setTotalDebt, 
    monthlyIncome, setMonthlyIncome, 
    savingsRate, setSavingsRate 
  } = useStore();

  const [scenario, setScenario] = useState('Standard');

  return (
    <main className="min-h-screen p-8 md:p-24 max-w-5xl mx-auto space-y-16">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4 text-center md:text-left"
      >
        <h1 className="text-6xl font-black tracking-tight text-slate-text dark:text-white">
          Financial <span className="text-mint-dark">Sandbox</span>
        </h1>
        <p className="text-xl text-slate-muted max-w-2xl">
          The ultimate flight simulator for your money. No spreadsheets, no guilt. Just play with the numbers and see the impact.
        </p>
      </motion.div>

      {/* Step 1: Baseline Facts */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-full bg-ocean-dark text-white flex items-center justify-center font-bold">1</div>
          <h2 className="text-2xl font-bold text-slate-text dark:text-white">The Baseline Facts</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ActionCard 
            title="Total Debt"
            description="All credit cards, loans, and balances combined."
            value={totalDebt}
            type="currency"
            onChange={setTotalDebt}
          />
          <ActionCard 
            title="Monthly Income"
            description="Your take-home pay after taxes and deductions."
            value={monthlyIncome}
            type="currency"
            onChange={setMonthlyIncome}
          />
        </div>
      </section>

      {/* Step 2: The Play Phase */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 rounded-full bg-mint-dark text-white flex items-center justify-center font-bold">2</div>
          <h2 className="text-2xl font-bold text-slate-text dark:text-white">Play with Scenarios</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="space-y-10">
            <ChoiceToggle 
              label="Simulation Mode"
              options={["Standard", "Aggressive"]}
              value={scenario}
              onChange={setScenario}
            />
            
            <TactileSlider 
              label="Monthly Savings Rate"
              value={savingsRate}
              min={0}
              max={100}
              unit="%"
              onChange={setSavingsRate}
            />
          </div>

          <div className="p-10 rounded-[3rem] bg-ocean/30 dark:bg-slate-900 border-2 border-dashed border-ocean-dark/20 flex flex-col justify-center items-center text-center space-y-4">
            <span className="text-sm font-bold text-ocean-dark uppercase tracking-widest">Live Projection</span>
            <div className="text-5xl font-black text-slate-text dark:text-white">
              ${(monthlyIncome * (savingsRate / 100)).toLocaleString()}
            </div>
            <p className="text-slate-muted">
              Monthly savings based on your {savingsRate}% goal.
            </p>
            <div className="pt-4 w-full h-2 bg-sand-dark rounded-full overflow-hidden">
               <motion.div 
                 className="h-full bg-mint-dark"
                 initial={{ width: 0 }}
                 animate={{ width: `${savingsRate}%` }}
               />
            </div>
          </div>
        </div>
      </section>

      <footer className="pt-24 pb-8 text-center text-slate-muted text-sm border-t border-sand-dark dark:border-slate-800">
        Google Cloud Run Ready • No Tracking • Pure Math
      </footer>
    </main>
  );
}
