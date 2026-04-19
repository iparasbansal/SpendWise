import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, TouchableOpacity, Share } from 'react-native';
import { useAppStore } from '@/src/store/useAppStore';
import { computeAnalytics, TimeFilter } from '@/src/utils/analyticsEngine';
import { PRO_DARK_THEME } from '@/src/theme/tokens';
import { PieChart } from 'react-native-gifted-charts';
import Animated, { FadeIn, FadeInDown, Layout } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

export default function AnalyticsScreen() {
  const transactions = useAppStore(state => state.transactions);
  const [filter, setFilter] = useState<TimeFilter>('1M');

  const analytics = useMemo(() => computeAnalytics(transactions, filter), [transactions, filter]);

  const handleFilterChange = (f: TimeFilter) => {
    Haptics.selectionAsync();
    setFilter(f);
  };

  const filteredTransactions = useMemo(() => {
    const now = new Date();
    const threshold = new Date(now);
    if (filter === '1W') threshold.setDate(now.getDate() - 7);
    else if (filter === '1M') threshold.setMonth(now.getMonth() - 1);
    else threshold.setFullYear(now.getFullYear() - 1);

    return transactions.filter((tx) => new Date(tx.date) >= threshold && (tx.type === 'expense' || !tx.type));
  }, [transactions, filter]);

  const trendData = useMemo(() => {
    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const timeline = Array.from({ length: 7 }, () => 0);
    const today = new Date();
    const start = new Date(today);
    start.setDate(today.getDate() - 6);

    filteredTransactions.forEach((tx) => {
      const txDate = new Date(tx.date);
      if (txDate >= start) {
        const index = Math.floor((txDate.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
        if (index >= 0 && index < 7) timeline[index] += tx.amount;
      }
    });

    return timeline.map((amount, index) => ({
      label: weekDays[(start.getDay() + index) % 7],
      amount,
    }));
  }, [filteredTransactions, filter]);

  const pieData = analytics.categoryBreakdown.map(cat => ({
    value: cat.amount,
    color: cat.color,
    text: cat.name,
  }));

  const handleExportCSV = async () => {
    const rows = [
      ['Title', 'Amount', 'Type', 'Category', 'Tag', 'Account', 'Date', 'Subscription', 'Recurring'].join(','),
      ...transactions.map((tx) => [
        tx.title,
        tx.amount,
        tx.type ?? 'expense',
        tx.category,
        tx.tag ?? '',
        tx.account ?? 'Main Wallet',
        tx.date,
        tx.isSubscription ? 'yes' : 'no',
        tx.isRecurring ? 'yes' : 'no',
      ].map((value) => `"${String(value).replace(/"/g, '""')}"`).join(',')),
    ];

    const csv = rows.join('\n');
    await Share.share({ title: 'SpendWise Transaction Export', message: csv });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FINANCIAL INSIGHTS</Text>
        <TouchableOpacity style={styles.exportButton} onPress={handleExportCSV}>
          <Ionicons name="download-outline" size={18} color={PRO_DARK_THEME.colors.background} />
          <Text style={styles.exportButtonText}>Export CSV</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterRow}>
        {['1W', '1M', '1Y'].map((f) => (
          <TouchableOpacity
            key={f}
            onPress={() => handleFilterChange(f as TimeFilter)}
            style={[styles.filterPill, filter === f && styles.filterPillActive]}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* PIE CHART BENTO */}
        <Animated.View entering={FadeInDown.delay(100)} layout={Layout.springify()} style={styles.card}>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Category Breakdown</Text>
            {pieData.length > 0 ? (
              <View style={styles.pieContainer}>
                <PieChart
                  data={pieData}
                  donut
                  innerRadius={70}
                  radius={110}
                  centerLabelComponent={() => {
                    return (
                      <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{ fontSize: 22, color: PRO_DARK_THEME.colors.text, fontWeight: 'bold' }}>₹{analytics.totalSpent}</Text>
                        <Text style={{ fontSize: 14, color: PRO_DARK_THEME.colors.textMuted }}>Spent</Text>
                      </View>
                    );
                  }}
                />
              </View>
            ) : (
                <Text style={styles.emptyText}>No data for this period.</Text>
            )}
          </View>
        </Animated.View>

        <View style={styles.bentoRow}>
          {/* EFFICIENCY SCORE */}
          <Animated.View entering={FadeInDown.delay(200)} layout={Layout.springify()} style={[styles.card, styles.halfCard]}>
            <View style={styles.cardContent}>
                <Ionicons name="flash" size={24} color={PRO_DARK_THEME.colors.success} />
                <Text style={styles.metricLabel}>Money Efficiency</Text>
                <Text style={[styles.metricValue, { color: PRO_DARK_THEME.colors.success }]}>{analytics.efficiencyScore}/100</Text>
            </View>
          </Animated.View>

          {/* CASH IN / OUT */}
          <Animated.View entering={FadeInDown.delay(250)} layout={Layout.springify()} style={[styles.card, styles.halfCard]}>
            <View style={styles.cardContent}>
                <Ionicons name="swap-vertical" size={24} color={PRO_DARK_THEME.colors.primary} />
                <Text style={styles.metricLabel}>Cash In / Out</Text>
                <Text style={styles.metricSub}>In: ₹{analytics.totalIncome}</Text>
                <Text style={styles.metricSub}>Out: ₹{analytics.totalSpent}</Text>
            </View>
          </Animated.View>
        </View>

        <View style={styles.bentoRow}>
          {/* CASHBACKS & REWARDS */}
          <Animated.View entering={FadeInDown.delay(300)} layout={Layout.springify()} style={[styles.card, styles.halfCard]}>
            <View style={styles.cardContent}>
                <Ionicons name="gift" size={24} color={PRO_DARK_THEME.colors.primary} />
                <Text style={styles.metricLabel}>Total Cashback</Text>
                <Text style={styles.metricValue}>₹{analytics.totalCashback}</Text>
            </View>
          </Animated.View>

          {/* PEAK DURATION */}
          <Animated.View entering={FadeInDown.delay(350)} layout={Layout.springify()} style={[styles.card, styles.halfCard]}>
            <View style={styles.cardContent}>
                <Ionicons name="time" size={24} color={PRO_DARK_THEME.colors.danger} />
                <Text style={styles.metricLabel}>Peak Spend Time</Text>
                <Text style={styles.metricValue}>{analytics.peakExpenseTimeOfDay}</Text>
                <Text style={styles.metricSub}>({analytics.peakExpenseHour}:00 onwards)</Text>
            </View>
          </Animated.View>
        </View>

        <Animated.View entering={FadeInDown.delay(375)} layout={Layout.springify()} style={styles.card}>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Weekly Spend Trend</Text>
            <View style={styles.trendRow}>
              {trendData.map((item) => {
                const maxAmount = Math.max(...trendData.map((d) => d.amount), 1);
                const barHeight = Math.max(24, (item.amount / maxAmount) * 100);
                return (
                  <View key={item.label} style={styles.trendBarGroup}>
                    <View style={[styles.trendBar, { height: barHeight }]} />
                    <Text style={styles.trendLabel}>{item.label}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        </Animated.View>

        {/* SUBSCRIPTIONS AND RECURRING */}
        <Animated.View entering={FadeInDown.delay(400)} layout={Layout.springify()} style={styles.card}>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Active Trajectories (Subscriptions)</Text>
            {analytics.subscriptions.length === 0 ? (
               <Text style={styles.emptyText}>No active subscriptions found.</Text>
            ) : (
                analytics.subscriptions.map((sub, i) => (
                    <View key={i} style={styles.subRow}>
                        <Text style={styles.subTitle}>{sub.title}</Text>
                        <Text style={styles.subAmount}>₹{sub.amount}</Text>
                    </View>
                ))
            )}
          </View>
        </Animated.View>

        {/* Spacer for bottom tab */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PRO_DARK_THEME.colors.background,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: PRO_DARK_THEME.colors.border,
  },
  headerTitle: {
    fontFamily: PRO_DARK_THEME.typography.heading,
    fontSize: 28,
    color: PRO_DARK_THEME.colors.text,
    letterSpacing: 1,
    fontWeight: '700',
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  filterPill: {
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 20,
    backgroundColor: PRO_DARK_THEME.colors.surface,
    marginRight: 12,
    borderWidth: 0.5,
    borderColor: PRO_DARK_THEME.colors.border,
  },
  filterPillActive: {
    backgroundColor: PRO_DARK_THEME.colors.primary,
    borderColor: PRO_DARK_THEME.colors.primary,
  },
  filterText: {
    color: PRO_DARK_THEME.colors.textMuted,
    fontFamily: PRO_DARK_THEME.typography.body,
    fontSize: 14,
    fontWeight: '600',
  },
  filterTextActive: {
    color: PRO_DARK_THEME.colors.background,
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  bentoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  card: {
    width: '100%',
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: PRO_DARK_THEME.colors.surface,
    borderWidth: 0.5,
    borderColor: PRO_DARK_THEME.colors.border,
    marginBottom: 16,
  },
  halfCard: {
    width: (width - 56) / 2,
    marginBottom: 0,
  },
  cardContent: {
    padding: 20,
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: PRO_DARK_THEME.colors.primary,
    borderRadius: 14,
    marginTop: 16,
  },
  exportButtonText: {
    color: PRO_DARK_THEME.colors.background,
    fontFamily: PRO_DARK_THEME.typography.body,
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 8,
  },
  cardTitle: {
    fontFamily: PRO_DARK_THEME.typography.body,
    fontSize: 16,
    color: PRO_DARK_THEME.colors.text,
    marginBottom: 20,
    fontWeight: '600',
  },
  pieContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricLabel: {
    fontFamily: PRO_DARK_THEME.typography.body,
    fontSize: 12,
    color: PRO_DARK_THEME.colors.textMuted,
    marginTop: 10,
    marginBottom: 5,
    fontWeight: '600',
  },
  metricValue: {
    fontFamily: PRO_DARK_THEME.typography.heading,
    fontSize: 22,
    color: PRO_DARK_THEME.colors.text,
    fontWeight: '700',
  },
  metricSub: {
    fontFamily: PRO_DARK_THEME.typography.body,
    fontSize: 12,
    color: PRO_DARK_THEME.colors.textMuted,
    marginTop: 4,
  },
  trendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 10,
  },
  trendBarGroup: {
    alignItems: 'center',
    width: 30,
  },
  trendBar: {
    width: 30,
    borderRadius: 12,
    backgroundColor: PRO_DARK_THEME.colors.primary,
  },
  trendLabel: {
    marginTop: 10,
    fontFamily: PRO_DARK_THEME.typography.body,
    fontSize: 10,
    color: PRO_DARK_THEME.colors.textMuted,
  },
  emptyText: {
    color: PRO_DARK_THEME.colors.textMuted,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  subRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: PRO_DARK_THEME.colors.border,
  },
  subTitle: {
    color: PRO_DARK_THEME.colors.text,
    fontFamily: PRO_DARK_THEME.typography.body,
    fontSize: 14,
  },
  subAmount: {
    color: PRO_DARK_THEME.colors.primary,
    fontWeight: '700',
    fontFamily: PRO_DARK_THEME.typography.mono,
  }
});
