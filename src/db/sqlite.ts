import { Platform } from 'react-native';
import { Transaction } from '@/src/store/useAppStore';

let isMocked = Platform.OS === 'web';

export const insertTransactionDb = async (tx: Transaction) => {
  if (isMocked) {
    console.log('Web mock: inserted tx', tx);
    return;
  }
  // Native sqlite would go here
};

export const deleteTransactionDb = async (id: string) => {
  if (isMocked) {
    console.log('Web mock: deleted tx', id);
    return;
  }
};

export const loadTransactionsDb = async (): Promise<Transaction[]> => {
  if (isMocked) {
    return [];
  }
  return [];
};
