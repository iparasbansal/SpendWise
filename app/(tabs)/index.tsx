import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useAppStore } from '@/src/store/useAppStore';
import { HealthRing } from '@/src/components/ui/HealthRing';
import Animated, { useSharedValue, useAnimatedProps, withTiming, Easing } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { TextInput } from 'react-native';
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

import { SPATIAL_THEME } from '@/src/theme/tokens';
import * as Haptics from 'expo-haptics';

export default function CommandCenter() {
  const balance = useAppStore((state) => state.balance);
  const budgetCap = useAppStore((state) => state.budgetCap);
  
  const animatedBalance = useSharedValue(0);

  useEffect(() => {
    animatedBalance.value = withTiming(balance, {
      duration: 1500,
      easing: Easing.out(Easing.exp),
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, [balance]);

  // Actually, reanimated 3 handles text naturally via useAnimatedProps on TextInput
  const animatedProps = useAnimatedProps(() => {
    return {
      text: `₹${animatedBalance.value.toFixed(0).replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')}`,
      defaultValue: `₹${animatedBalance.value.toFixed(0).replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')}`
    } as any;
  });

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.dateLabel}>COMMAND CENTER</Text>
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.ringContainer}>
            <HealthRing spent={balance} budget={budgetCap} />
            <View style={styles.balanceOverlay}>
              <Text style={styles.balanceLabel}>Total Spent</Text>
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

        {/* Bento-Box Grid */}
        <View style={styles.bentoGrid}>
          {/* Bento Tile 1 */}
          <BlurView intensity={SPATIAL_THEME.glass.intensity} tint="dark" style={[styles.bentoTile, styles.bentoWide]}>
            <Text style={styles.bentoTitle}>Financial Health</Text>
            <Text style={styles.bentoValue}>{balance <= budgetCap ? 'Optimal' : 'Critical'}</Text>
          </BlurView>
          
          <View style={styles.bentoRow}>
            {/* Bento Tile 2 */}
            <BlurView intensity={SPATIAL_THEME.glass.intensity} tint="dark" style={[styles.bentoTile, styles.bentoSquare]}>
               <Text style={styles.bentoTitle}>AI Nudge</Text>
               <Text style={styles.bentoText}>Spend 20% less to reach goal</Text>
            </BlurView>
            {/* Bento Tile 3 */}
            <BlurView intensity={SPATIAL_THEME.glass.intensity} tint="dark" style={[styles.bentoTile, styles.bentoSquare]}>
               <Text style={styles.bentoTitle}>Saved</Text>
               <Text style={styles.bentoValue}>₹12K</Text>
            </BlurView>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SPATIAL_THEME.colors.background,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 40,
  },
  dateLabel: {
    fontFamily: SPATIAL_THEME.typography.hero,
    fontSize: 12,
    letterSpacing: 4,
    color: 'rgba(255,255,255,0.5)',
    fontWeight: '900',
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  ringContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceLabel: {
    fontFamily: SPATIAL_THEME.typography.thin,
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 2,
    marginBottom: 8,
  },
  heroBalance: {
    fontFamily: SPATIAL_THEME.typography.hero,
    fontSize: 48,
    color: '#FFF',
    fontWeight: '900',
    textAlign: 'center',
  },
  bentoGrid: {
    gap: 16,
  },
  bentoRow: {
    flexDirection: 'row',
    gap: 16,
  },
  bentoTile: {
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    overflow: 'hidden',
  },
  bentoWide: {
    width: '100%',
    height: 120,
    justifyContent: 'space-between',
  },
  bentoSquare: {
    flex: 1,
    height: 160,
    justifyContent: 'space-between',
  },
  bentoTitle: {
    fontFamily: SPATIAL_THEME.typography.thin,
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    letterSpacing: 1,
  },
  bentoValue: {
    fontFamily: SPATIAL_THEME.typography.hero,
    fontSize: 28,
    color: '#FFF',
  },
  bentoText: {
    fontFamily: SPATIAL_THEME.typography.regular,
    fontSize: 16,
    color: '#FFF',
    lineHeight: 24,
  }
});
