import React, { useRef } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useAppStore } from '@/src/store/useAppStore';
import { BlurView } from 'expo-blur';
import { SPATIAL_THEME } from '@/src/theme/tokens';
import * as Haptics from 'expo-haptics';
import { RectButton, Swipeable } from 'react-native-gesture-handler';

export default function LedgerScreen() {
  const transactions = useAppStore((state) => state.transactions);
  const removeTransaction = useAppStore((state) => state.removeTransaction);

  const mockData = [
    { id: '1', title: 'Apple Vision Pro', amount: 350000, category: 'Tech', date: 'Today' },
    { id: '2', title: 'Uber Black', amount: 2500, category: 'Transport', date: 'Today' },
    { id: '3', title: 'Zara', amount: 15400, category: 'Shopping', date: 'Yesterday' },
    ...transactions,
  ];

  const renderRightActions = (id: string, dragX: any) => {
    return (
      <RectButton 
        style={styles.deleteAction} 
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          removeTransaction(id);
        }}>
        <Text style={styles.actionText}>Delete</Text>
      </RectButton>
    );
  };

  const renderItem = ({ item }: { item: any }) => (
    <Swipeable renderRightActions={(progress, dragX) => renderRightActions(item.id, dragX)}>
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
          estimatedItemSize={90}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          showsVerticalScrollIndicator={false}
          onScroll={() => Haptics.selectionAsync()}
        />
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
  }
});
