import React, { useRef } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useAppStore } from '@/src/store/useAppStore';
import { BlurView } from 'expo-blur';
import { SPATIAL_THEME } from '@/src/theme/tokens';
import * as Haptics from 'expo-haptics';
import { RectButton, Swipeable } from 'react-native-gesture-handler';
import Animated, { useSharedValue, withRepeat, withSequence, withTiming, useAnimatedStyle, Easing } from 'react-native-reanimated';
import { useEffect, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useTransactions } from '@/src/hooks/useTransactions';

export default function LedgerScreen() {
  // Fire TanStack Query explicitly
  useTransactions();

  const transactions = useAppStore((state) => state.transactions);
  const removeTransaction = useAppStore((state) => state.removeTransaction);
  const [isRecording, setIsRecording] = useState(false);
  
  const pulse = useSharedValue(1);

  useEffect(() => {
    if (isRecording) {
      pulse.value = withRepeat(
        withSequence(
          withTiming(1.3, { duration: 600, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 600, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
    } else {
      pulse.value = withTiming(1, { duration: 300 });
    }
  }, [isRecording]);

  const animatedMicStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    shadowOpacity: isRecording ? 0.8 : 0.4,
  }));


  const mockData = [
    { id: '1', title: 'Apple Vision Pro', amount: 350000, category: 'Tech', date: 'Today' },
    { id: '2', title: 'Uber Black', amount: 2500, category: 'Transport', date: 'Today' },
    { id: '3', title: 'Zara', amount: 15400, category: 'Shopping', date: 'Yesterday' },
    ...transactions,
  ];

  const renderRightActions = (id: string, amount: number, dragX: any) => {
    return (
      <RectButton 
        style={styles.deleteAction} 
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          removeTransaction(id, amount);
        }}>
        <Text style={styles.actionText}>Delete</Text>
      </RectButton>
    );
  };

  const renderItem = ({ item }: { item: any }) => (
    <Swipeable renderRightActions={(progress, dragX) => renderRightActions(item.id, item.amount, dragX)}>
      <View style={styles.itemContainer}>
        <BlurView intensity={SPATIAL_THEME.glass.intensity} tint="dark" style={styles.itemBlur}>
          <View style={styles.itemContent}>
            <View>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemCategory}>{item.category}</Text>
            </View>
            <Text style={styles.itemAmount}>-₹{item.amount.toLocaleString()}</Text>
          </View>
        </BlurView>
      </View>
    </Swipeable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>SMART LEDGER</Text>
      </View>
      <View style={styles.listContainer}>
        <FlashList
          data={mockData}
          renderItem={renderItem}
          // @ts-expect-error - React 19 types conflicts with FlashList Prop
          estimatedItemSize={90}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          showsVerticalScrollIndicator={false}
          onScroll={() => Haptics.selectionAsync()}
        />
      </View>
      
      {/* Voice-to-Expense FAB */}
      <View style={styles.fabContainer}>
        <Animated.View style={[styles.fabGlow, animatedMicStyle]}>
          <RectButton
             style={[styles.fab, isRecording && styles.fabRecording]}
             onPress={() => {
               Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
               setIsRecording(!isRecording);
             }}
          >
            <Ionicons name="mic" size={28} color={isRecording ? SPATIAL_THEME.colors.bloodRed : SPATIAL_THEME.colors.emeraldGreen} />
          </RectButton>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SPATIAL_THEME.colors.background,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontFamily: SPATIAL_THEME.typography.hero,
    fontSize: 12,
    letterSpacing: 4,
    color: 'rgba(255,255,255,0.5)',
    fontWeight: '900',
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  itemContainer: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  itemBlur: {
    padding: 20,
  },
  itemContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemTitle: {
    fontFamily: SPATIAL_THEME.typography.regular,
    fontSize: 18,
    color: '#FFF',
    marginBottom: 4,
  },
  itemCategory: {
    fontFamily: SPATIAL_THEME.typography.thin,
    fontSize: 12,
    color: SPATIAL_THEME.colors.cyberBlue,
  },
  itemAmount: {
    fontFamily: SPATIAL_THEME.typography.hero,
    fontSize: 20,
    color: '#FFF',
  },
  deleteAction: {
    backgroundColor: SPATIAL_THEME.colors.bloodRed,
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: '100%',
    borderRadius: 20,
    marginLeft: 12,
  },
  actionText: {
    color: '#FFF',
    fontFamily: SPATIAL_THEME.typography.hero,
    fontSize: 14,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 110,
    right: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabGlow: {
    shadowColor: SPATIAL_THEME.colors.emeraldGreen,
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 20,
  },
  fab: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(0, 255, 102, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 102, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabRecording: {
    backgroundColor: 'rgba(255, 0, 60, 0.1)',
    borderColor: 'rgba(255, 0, 60, 0.5)',
  }
});
