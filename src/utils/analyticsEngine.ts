import { Transaction } from '@/src/store/useAppStore';

export type TimeFilter = '1W' | '1M' | '1Y';

export interface AnalyticsSummary {
  totalSpent: number;
  totalIncome: number;
  totalCashback: number;
  peakExpenseHour: number;
  peakExpenseTimeOfDay: string;
  efficiencyScore: number;
  categoryBreakdown: { name: string; amount: number; color: string; legendFontColor: string }[];
  recurringExpenses: Transaction[];
  subscriptions: Transaction[];
}

const PROFESSIONAL_PALETTE = ['#3B82F6', '#10B981', '#EF4444', '#6366F1', '#8B5CF6', '#F59E0B'];

export const computeAnalytics = (transactions: Transaction[], filter: TimeFilter): AnalyticsSummary => {
  const now = new Date();
  const filterThreshold = new Date(now);

  if (filter === '1W') filterThreshold.setDate(now.getDate() - 7);
  else if (filter === '1M') filterThreshold.setMonth(now.getMonth() - 1);
  else if (filter === '1Y') filterThreshold.setFullYear(now.getFullYear() - 1);

  // Filter transactions
  const filtered = transactions.filter(t => new Date(t.date) >= filterThreshold);

  let totalSpent = 0;
  let totalIncome = 0;
  let totalCashback = 0;
  const categoryMap: Record<string, number> = {};
  const hourMap: Record<number, number> = {};
  const recurringExpenses: Transaction[] = [];
  const subscriptions: Transaction[] = [];

  filtered.forEach((tx) => {
    if (tx.type === 'expense' || !tx.type) {
      totalSpent += tx.amount;
      categoryMap[tx.category] = (categoryMap[tx.category] || 0) + tx.amount;
      
      const hour = new Date(tx.date).getHours();
      hourMap[hour] = (hourMap[hour] || 0) + tx.amount;

      if (tx.isRecurring) recurringExpenses.push(tx);
      if (tx.isSubscription) subscriptions.push(tx);
    } else if (tx.type === 'income') {
      totalIncome += tx.amount;
    } else if (tx.type === 'cashback') {
      totalCashback += tx.amount;
    }
  });

  // Calculate efficiency score (Income vs Spent ratio mapped to 0-100)
  // E.g., if you spent 50% of income, score is very high (90+). If you spent >100%, score drops to 0.
  let efficiencyScore = 0;
  if (totalIncome > 0) {
    const ratio = totalSpent / totalIncome;
    efficiencyScore = Math.max(0, Math.min(100, Math.round((1 - ratio) * 100 + 40))); // Algorithm scalar 
  } else {
    efficiencyScore = totalSpent === 0 ? 100 : 0;
  }

  // Find peak hour
  let peakHour = 0;
  let maxSpentHourAmount = 0;
  Object.keys(hourMap).forEach((h) => {
    if (hourMap[parseInt(h)] > maxSpentHourAmount) {
      maxSpentHourAmount = hourMap[parseInt(h)];
      peakHour = parseInt(h);
    }
  });

  const timeOfDay = 
    peakHour >= 5 && peakHour < 12 ? 'Morning' :
    peakHour >= 12 && peakHour < 17 ? 'Afternoon' :
    peakHour >= 17 && peakHour < 21 ? 'Evening' : 'Night';

  // Format category specifically for PieChart format
  const categoryBreakdown = Object.keys(categoryMap).map((cat, index) => ({
    name: cat,
    amount: categoryMap[cat],
    color: PROFESSIONAL_PALETTE[index % PROFESSIONAL_PALETTE.length],
    legendFontColor: '#FFF',
  }));

  return {
    totalSpent,
    totalIncome,
    totalCashback,
    peakExpenseHour: peakHour,
    peakExpenseTimeOfDay: timeOfDay,
    efficiencyScore,
    categoryBreakdown,
    recurringExpenses,
    subscriptions,
  };
};
