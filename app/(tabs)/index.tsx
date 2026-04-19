import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput } from 'react-native';
import { useAppStore } from '@/src/store/useAppStore';
import { HealthRing } from '@/src/components/ui/HealthRing';
import Animated, { useSharedValue, useAnimatedProps, withTiming, Easing } from 'react-native-reanimated';
import { PRO_DARK_THEME } from '@/src/theme/tokens';
import * as Haptics from 'expo-haptics';

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

export default function OverviewScreen() {
  const balance = useAppStore((state) => state.balance);
  const budgetCap = useAppStore((state) => state.budgetCap);
  const activeAccount = useAppStore((state) => state.activeAccount);
  const goalProgress = Math.min(1, budgetCap > 0 ? balance / budgetCap : 0);
  const remainingBudget = budgetCap - balance;
  
  const animatedBalance = useSharedValue(0);

  useEffect(() => {
    animatedBalance.value = withTiming(balance, {
      duration: 1200,
      easing: Easing.out(Easing.cubic),
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, [balance]);

  const animatedProps = useAnimatedProps(() => {
    const formatted = animatedBalance.value.toFixed(0).replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,');
    return {
      text: `₹${formatted}`,
      defaultValue: `₹${formatted}`
    } as any;
  });

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>EXECUTIVE SUMMARY</Text>
        </View>

        <View style={styles.heroSection}>
          <View style={styles.ringContainer}>
            <HealthRing spent={balance} budget={budgetCap} color={PRO_DARK_THEME.colors.primary} />
            <View style={styles.balanceOverlay}>
              <Text style={styles.balanceLabel}>TOTAL OUTFLOW</Text>
              <AnimatedTextInput
                underlineColorAndroid="transparent"
                editable={false}
                value={`₹${balance.toLocaleString()}`}
                animatedProps={animatedProps}
                style={styles.heroBalance}
              />
            </View>
          </View>
        </View>

        <View style={styles.budgetCard}>
          <Text style={styles.bentoTitle}>BUDGET STATUS</Text>
          <Text style={[
            styles.bentoValue, 
            { color: balance <= budgetCap ? PRO_DARK_THEME.colors.text : PRO_DARK_THEME.colors.danger }
          ]}>
            {balance <= budgetCap ? 'On Track' : 'Over Target'}
          </Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${goalProgress * 100}%` }]} />
          </View>
          <Text style={styles.goalText}>{Math.round(goalProgress * 100)}% of ₹{budgetCap.toLocaleString()} goal • {remainingBudget >= 0 ? `₹${remainingBudget.toLocaleString()} remaining` : `₹${Math.abs(remainingBudget).toLocaleString()} over`}</Text>
          <Text style={styles.accountLabel}>Account: {activeAccount}</Text>
        </View>
        
        <View style={styles.bentoRow}>
          <View style={[styles.bentoTile, styles.bentoSquare]}>
             <Text style={styles.bentoTitle}>AI DIRECTIVE</Text>
             <Text style={styles.bentoText}>Optimize discretionary spending to meet Q2 targets.</Text>
          </View>
          <View style={[styles.bentoTile, styles.bentoSquare]}>
             <Text style={styles.bentoTitle}>LIQUIDITY</Text>
             <Text style={styles.bentoValue}>₹12.5K</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PRO_DARK_THEME.colors.background },
  scrollContent: { padding: 20, paddingTop: 60, paddingBottom: 100 },
  header: { marginBottom: 30 },
  headerTitle: { fontFamily: PRO_DARK_THEME.typography.heading, fontSize: 13, letterSpacing: 1.5, color: PRO_DARK_THEME.colors.textMuted, fontWeight: '600' },
  heroSection: { alignItems: 'center', marginBottom: 40 },
  ringContainer: { position: 'relative', alignItems: 'center', justifyContent: 'center' },
  balanceOverlay: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  balanceLabel: { fontFamily: PRO_DARK_THEME.typography.body, fontSize: 12, color: PRO_DARK_THEME.colors.textMuted, letterSpacing: 1, marginBottom: 4, fontWeight: '500' },
  heroBalance: { fontFamily: PRO_DARK_THEME.typography.heading, fontSize: 44, color: PRO_DARK_THEME.colors.text, fontWeight: '700', textAlign: 'center' },
  bentoGrid: { gap: 16 },
  budgetCard: { borderRadius: 16, padding: 20, backgroundColor: PRO_DARK_THEME.colors.surface, borderWidth: 0.5, borderColor: PRO_DARK_THEME.colors.border, marginBottom: 16 },
  bentoRow: { flexDirection: 'row', gap: 16 },
  bentoTile: { borderRadius: 16, padding: 20, backgroundColor: PRO_DARK_THEME.colors.surface, borderWidth: 0.5, borderColor: PRO_DARK_THEME.colors.border },
  bentoWide: { width: '100%', height: 110, justifyContent: 'space-between' },
  bentoSquare: { flex: 1, height: 140, justifyContent: 'space-between' },
  bentoTitle: { fontFamily: PRO_DARK_THEME.typography.body, fontSize: 12, color: PRO_DARK_THEME.colors.textMuted, letterSpacing: 0.5, fontWeight: '600' },
  bentoValue: { fontFamily: PRO_DARK_THEME.typography.heading, fontSize: 26, color: PRO_DARK_THEME.colors.text, fontWeight: '600' },
  bentoText: { fontFamily: PRO_DARK_THEME.typography.body, fontSize: 14, color: PRO_DARK_THEME.colors.text, lineHeight: 20 },
  progressBar: { width: '100%', height: 8, borderRadius: 999, backgroundColor: PRO_DARK_THEME.colors.background, marginVertical: 12, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: PRO_DARK_THEME.colors.primary, borderRadius: 999 },
  goalText: { fontFamily: PRO_DARK_THEME.typography.body, fontSize: 12, color: PRO_DARK_THEME.colors.textMuted, marginBottom: 6 },
  accountLabel: { fontFamily: PRO_DARK_THEME.typography.body, fontSize: 12, color: PRO_DARK_THEME.colors.text, fontWeight: '600' }
});
