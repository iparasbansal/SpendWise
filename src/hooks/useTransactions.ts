import { useQuery } from '@tanstack/react-query';
import { loadTransactionsDb } from '@/src/db/sqlite';
import { useAppStore } from '@/src/store/useAppStore';
import { useEffect } from 'react';

/**
 * Hook combining TanStack Query with Zustand & SQLite
 * Fetches data asynchronously and populates our lightning-fast Zustand/MMKV cache
 */
export function useTransactions() {
  const setTransactions = useAppStore(state => state.setTransactions);

  const query = useQuery({
    queryKey: ['transactions'],
    queryFn: async () => {
      const { MOCK_HISTORY } = await import('@/src/utils/mockData');
      return MOCK_HISTORY;
    },
  });

  // Whenever TanStack Query resolves new data from SQLite, hydrate Zustand
  useEffect(() => {
    if (query.data) {
      setTransactions(query.data);
    }
  }, [query.data, setTransactions]);

  return query;
}
