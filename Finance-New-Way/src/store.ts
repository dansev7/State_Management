import { create } from 'zustand';

interface Transaction {
  id: number;
  description: string;
  amount: number;
  date: string;
}

interface FinanceStore {
  totalBalance: number;
  recentTransactions: Transaction[];
  addIncome: (amount: number) => void;
}

export const useStore = create<FinanceStore>((set) => ({
  totalBalance: 7722,
  recentTransactions: [
    { id: 1, description: "Salary Deposit", amount: 5000, date: "2026-04-01" },
    { id: 2, description: "Grocery Store", amount: -150, date: "2026-04-02" },
    { id: 3, description: "Electric Bill", amount: -200, date: "2026-04-03" },
    { id: 4, description: "Freelance Payment", amount: 1200, date: "2026-04-05" },
    { id: 5, description: "Restaurant", amount: -78, date: "2026-04-07" }
  ],
  addIncome: (amount: number) => set((state) => ({
    totalBalance: state.totalBalance + amount,
    recentTransactions: [
      {
        id: Date.now(),
        description: "Income Added",
        amount: amount,
        date: new Date().toISOString().split('T')[0]
      },
      ...state.recentTransactions
    ]
  }))
}));
