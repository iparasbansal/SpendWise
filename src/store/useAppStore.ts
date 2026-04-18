import { create } from 'zustand';

export interface Transaction {
  id: string;
  amount: number;
  category: string;
  date: string;
  title: string;
}

interface AppState {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  balance: number;
  budgetCap: number;
  transactions: Transaction[];
  setTransactions: (transactions: Transaction[]) => void;
  addTransaction: (tx: Transaction) => void;
  removeTransaction: (id: string, amount: number) => void;
}

export const useAppStore = create<AppState>()(
  (set) => ({
      isAuthenticated: false,
      login: () => set({ isAuthenticated: true }),
      logout: () => set({ isAuthenticated: false }),
      balance: 145000,
      budgetCap: 150000,
      transactions: [],
      setTransactions: (transactions) => set({ transactions }),
      addTransaction: (tx) => {
        set((state) => ({ 
          transactions: [tx, ...state.transactions],
          balance: state.balance + tx.amount,
        }));
        import('../db/sqlite').then(db => db.insertTransactionDb(tx).catch(console.error));
      },
      removeTransaction: (id, amount) => {
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
          balance: state.balance - amount,
        }));
        import('../db/sqlite').then(db => db.deleteTransactionDb(id).catch(console.error));
      },
  })
);
