import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  totalDebt: number;
  monthlyIncome: number;
  savingsRate: number;
  setTotalDebt: (value: number) => void;
  setMonthlyIncome: (value: number) => void;
  setSavingsRate: (value: number) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      totalDebt: 5000,
      monthlyIncome: 3000,
      savingsRate: 10,
      setTotalDebt: (value) => set({ totalDebt: value }),
      setMonthlyIncome: (value) => set({ monthlyIncome: value }),
      setSavingsRate: (value) => set({ savingsRate: value }),
    }),
    {
      name: 'hello-fin-storage',
    }
  )
);
