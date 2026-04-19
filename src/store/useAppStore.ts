import { create } from 'zustand';

export interface Transaction {
  id: string;
  amount: number;
  category: string;
  date: string;
  title: string;
  type?: 'expense' | 'income' | 'cashback';
  isSubscription?: boolean;
  isRecurring?: boolean;
  account?: string;
  tag?: string;
}

interface AppState {
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  balance: number;
  budgetCap: number;
  activeAccount: string;
  transactions: Transaction[];
  setTransactions: (transactions: Transaction[]) => void;
  addTransaction: (tx: Transaction) => void;
  removeTransaction: (id: string) => void;
  setActiveAccount: (account: string) => void;
}

export const useAppStore = create<AppState>()(
  (set) => ({
      isAuthenticated: false,
      login: () => set({ isAuthenticated: true }),
      logout: () => set({ isAuthenticated: false }),
      balance: 145000,
      budgetCap: 150000,
      activeAccount: 'Main Wallet',
      transactions: [],
      setTransactions: (transactions) => set({ transactions }),
      setActiveAccount: (account) => set({ activeAccount: account }),
      addTransaction: (tx) => {
        set((state) => ({ 
          transactions: [tx, ...state.transactions],
          balance: tx.type === 'expense' || !tx.type ? state.balance + tx.amount : state.balance,
        }));
        import('../db/sqlite').then(db => db.insertTransactionDb(tx).catch(console.error));
      },
      removeTransaction: (id) => {
        set((state) => {
          const tx = state.transactions.find((t) => t.id === id);
          return {
            transactions: state.transactions.filter((t) => t.id !== id),
            balance: tx && (tx.type === 'expense' || !tx.type) ? state.balance - tx.amount : state.balance,
          };
        });
        import('../db/sqlite').then(db => db.deleteTransactionDb(id).catch(console.error));
      },
  })
);
