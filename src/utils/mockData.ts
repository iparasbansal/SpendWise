import { Transaction } from '@/src/store/useAppStore';

const generateMockTransactions = (): Transaction[] => {
  const transactions: Transaction[] = [];
  const now = new Date();
  
  const addTx = (
    daysAgo: number,
    hour: number,
    amount: number,
    title: string,
    category: string,
    type: 'expense'|'income'|'cashback',
    account = 'Main Wallet',
    tag = 'general',
    isSubscription = false,
    isRecurring = false
  ) => {
    const d = new Date(now);
    d.setDate(d.getDate() - daysAgo);
    d.setHours(hour, Math.floor(Math.random() * 60));
    transactions.push({
      id: Math.random().toString(36).substr(2, 9),
      amount,
      title,
      category,
      type,
      account,
      tag,
      isSubscription,
      isRecurring,
      date: d.toISOString(),
    });
  };

  // Recent Week
  addTx(1, 14, 250, 'Starbucks', 'Food', 'expense', 'Personal Card', 'dining');
  addTx(1, 19, 1200, 'Zomato', 'Food', 'expense', 'Personal Card', 'dining');
  addTx(2, 10, 5000, 'Electricity Bill', 'Utilities', 'expense', 'Household', 'utilities', false, true);
  addTx(3, 11, 150000, 'Salary', 'Income', 'income', 'Payroll', 'salary', false, true);
  addTx(3, 15, 1200, 'Nike Store', 'Shopping', 'expense', 'Corporate Card', 'shopping');
  addTx(4, 9, 30, 'Cashback - Groceries', 'Rewards', 'cashback', 'Main Wallet', 'rewards');
  addTx(5, 20, 800, 'Uber', 'Transport', 'expense', 'Personal Card', 'travel');
  addTx(6, 12, 120, 'Netflix', 'Entertainment', 'expense', 'Personal Card', 'subscription', true, true);

  // Recent Month
  addTx(12, 14, 4500, 'Supermarket', 'Groceries', 'expense', 'Personal Card', 'food');
  addTx(15, 9, 400, 'Spotify', 'Entertainment', 'expense', 'Personal Card', 'subscription', true, true);
  addTx(18, 19, 3500, 'Dinner Date', 'Food', 'expense', 'Corporate Card', 'dining');
  addTx(25, 10, 200, 'Cashback - Fuel', 'Rewards', 'cashback', 'Main Wallet', 'rewards');
  addTx(28, 16, 2000, 'Fuel', 'Transport', 'expense', 'Personal Card', 'travel');

  // Older (Past Year)
  for (let i = 40; i < 360; i += 30) {
    addTx(i, 11, 150000, 'Salary', 'Income', 'income', 'Payroll', 'salary', false, true);
    addTx(i + 2, 10, 15000, 'Rent', 'Housing', 'expense', 'Household', 'housing', false, true);
    addTx(i + 5, 20, 3000, 'Dining out', 'Food', 'expense', 'Corporate Card', 'dining');
    addTx(i + 15, 16, 2000, 'Fuel', 'Transport', 'expense', 'Personal Card', 'travel');
    addTx(i + 10, 8, 50, 'Cashback', 'Rewards', 'cashback', 'Main Wallet', 'rewards');
  }

  // Sort descending by date
  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const MOCK_HISTORY = generateMockTransactions();
