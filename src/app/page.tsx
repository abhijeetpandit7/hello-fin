'use client';

import { DebtDrain } from '@/components/pillars/DebtDrain';
import { useStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Home() {
  const { setTotalDebt } = useStore();
  const [nlpText, setNlpText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleNlpParse = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/parse-finance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: nlpText }),
      });
      const data = await res.json();
      if (data.debt) {
        setTotalDebt(data.debt);
      }
      setNlpText('');
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-8 md:p-24 max-w-6xl mx-auto space-y-24">
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6 text-center"
      >
        <h1 className="text-7xl font-black tracking-tight text-slate-text dark:text-white">
          Financial <span className="text-mint-dark">Sandbox</span>
        </h1>
        <p className="text-xl text-slate-muted max-w-2xl mx-auto">
          The ultimate flight simulator for your money. No spreadsheets, no guilt. Just play with the numbers and see the impact.
        </p>

        {/* NLP Onboarding */}
        <div className="max-w-xl mx-auto mt-12 p-6 bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-ocean/30">
          <label className="block text-sm font-bold text-slate-muted uppercase tracking-widest mb-4">
            Just tell me your situation
          </label>
          <div className="flex gap-2">
            <input 
              type="text"
              value={nlpText}
              onChange={(e) => setNlpText(e.target.value)}
              placeholder='e.g., "I owe 4k on my Chase card at 24%"'
              className="flex-1 bg-sand/50 dark:bg-slate-900 border-none rounded-xl px-4 py-3 text-slate-text dark:text-white focus:ring-2 focus:ring-ocean-dark"
            />
            <button 
              onClick={handleNlpParse}
              disabled={loading || !nlpText}
              className="px-6 py-3 bg-ocean-dark text-white rounded-xl font-bold hover:bg-ocean duration-200 disabled:opacity-50"
            >
              {loading ? 'Parsing...' : 'Setup'}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Pillars Section */}
      <div className="space-y-32">
        <DebtDrain />
        
        {/* Placeholders for upcoming pillars */}
        <section className="opacity-20 pointer-events-none grayscale">
           <h2 className="text-3xl font-black mb-4">2. The Idle Cash Trap</h2>
           <div className="h-64 bg-sand rounded-3xl border-2 border-dashed border-slate-300"></div>
        </section>

        <section className="opacity-20 pointer-events-none grayscale">
           <h2 className="text-3xl font-black mb-4">3. Guilt-Free Spending</h2>
           <div className="h-64 bg-sand rounded-3xl border-2 border-dashed border-slate-300"></div>
        </section>

        <section className="opacity-20 pointer-events-none grayscale">
           <h2 className="text-3xl font-black mb-4">4. The Time Machine</h2>
           <div className="h-64 bg-sand rounded-3xl border-2 border-dashed border-slate-300"></div>
        </section>
      </div>

      <footer className="pt-24 pb-8 text-center text-slate-muted text-sm border-t border-sand-dark dark:border-slate-800">
        Google Cloud Run Ready • No Tracking • Pure Math • Phase 4 Ready
      </footer>
    </main>
  );
}
