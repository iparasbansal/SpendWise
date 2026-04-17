import { create } from 'zustand';
import { MMKV } from 'react-native-mmkv';
import { persist, StateStorage, createJSONStorage } from 'zustand/middleware';

export const storage = new MMKV({
  id: 'spendwise-storage',
  encryptionKey: 'spatial-luxury-encryption'
});

const zustandStorage: StateStorage = {
  setItem: (name, value) => {
    return storage.set(name, value);
  },
  getItem: (name) => {
    const value = storage.getString(name);
    return value ?? null;
  },
  removeItem: (name) => {
    return storage.delete(name);
  },
};

interface Transaction {
  id: string;
  amount: number;
  category: string;
  date: string;
  title: string;
}

interface AppState {
  balance: number;
  budgetCap: number;
  transactions: Transaction[];
  addTransaction: (tx: Transaction) => void;
  removeTransaction: (id: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      balance: 145000,
      budgetCap: 150000,
      transactions: [],
      addTransaction: (tx) => set((state) => ({ 
        transactions: [tx, ...state.transactions],
        balance: state.balance + tx.amount,
      })),
      removeTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter((t) => t.id !== id),
      })),
    }),
    {
      name: 'spendwise-storage',
      storage: createJSONStorage(() => zustandStorage),
    }
  )
);
