import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useAppStore, Transaction } from '@/src/store/useAppStore';
import { PRO_DARK_THEME } from '@/src/theme/tokens';
import * as Haptics from 'expo-haptics';
import { RectButton, Swipeable } from 'react-native-gesture-handler';
import { Ionicons } from '@expo/vector-icons';
import { useTransactions } from '@/src/hooks/useTransactions';

const TRANSACTION_TYPES: Array<'expense' | 'income' | 'cashback'> = ['expense', 'income', 'cashback'];

export default function LedgerScreen() {
  useTransactions();
  const transactions = useAppStore((state) => state.transactions);
  const addTransaction = useAppStore((state) => state.addTransaction);
  const removeTransaction = useAppStore((state) => state.removeTransaction);
  const activeAccount = useAppStore((state) => state.activeAccount);
  const setActiveAccount = useAppStore((state) => state.setActiveAccount);

  const [searchText, setSearchText] = useState('');
  const [selectedAccount, setSelectedAccount] = useState('All Accounts');
  const [formTitle, setFormTitle] = useState('');
  const [formAmount, setFormAmount] = useState('');
  const [formCategory, setFormCategory] = useState('');
  const [formAccount, setFormAccount] = useState('Main Wallet');
  const [formTag, setFormTag] = useState('general');
  const [formType, setFormType] = useState<'expense' | 'income' | 'cashback'>('expense');
  const [formSubscription, setFormSubscription] = useState(false);
  const [formRecurring, setFormRecurring] = useState(false);

  const accountOptions = useMemo(() => {
    const accounts = Array.from(new Set(transactions.map((tx) => tx.account || 'Main Wallet')));
    return ['All Accounts', 'Main Wallet', ...accounts.filter((account) => account !== 'Main Wallet')];
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    const lower = searchText.toLowerCase();
    return transactions.filter((tx) => {
      const matchesSearch =
        tx.title.toLowerCase().includes(lower) ||
        tx.category.toLowerCase().includes(lower) ||
        (tx.tag?.toLowerCase().includes(lower) ?? false) ||
        (tx.account?.toLowerCase().includes(lower) ?? false);
      const matchesAccount = selectedAccount === 'All Accounts' || (tx.account || 'Main Wallet') === selectedAccount;
      return matchesSearch && matchesAccount;
    });
  }, [transactions, searchText, selectedAccount]);

  const handleAddTransaction = () => {
    const amount = Number(formAmount.replace(/[^0-9.]/g, ''));
    if (!formTitle || !formCategory || amount <= 0) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    addTransaction({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title: formTitle,
      amount,
      category: formCategory,
      type: formType,
      account: formAccount,
      tag: formTag || 'general',
      isSubscription: formSubscription,
      isRecurring: formRecurring,
      date: new Date().toISOString(),
    });

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setFormTitle('');
    setFormAmount('');
    setFormCategory('');
    setFormTag('general');
    setFormSubscription(false);
    setFormRecurring(false);
  };

  const renderRightActions = (id: string) => {
    return (
      <RectButton
        style={styles.deleteAction}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          removeTransaction(id);
        }}
      >
        <Ionicons name="trash-outline" size={24} color="#FFF" />
      </RectButton>
    );
  };

  const renderItem = ({ item }: { item: Transaction }) => (
    <Swipeable renderRightActions={() => renderRightActions(item.id)}>
      <View style={styles.itemContainer}>
        <View style={styles.itemLeft}>
          <Text style={styles.itemTitle}>{item.title}</Text>
          <Text style={styles.itemMeta}>{item.category} · {item.tag ?? 'general'} · {item.account ?? 'Main Wallet'}</Text>
          <Text style={styles.itemDate}>{new Date(item.date).toLocaleString()}</Text>
        </View>
        <View style={styles.itemRight}>
          <Text style={[styles.itemAmount, item.type === 'income' ? styles.income : item.type === 'cashback' ? styles.cashback : styles.expense]}>
            {item.type === 'income' ? '₹' : item.type === 'cashback' ? `+₹${item.amount.toLocaleString()}` : `-₹${item.amount.toLocaleString()}`}
          </Text>
          {item.isSubscription && <Text style={styles.subscriptionLabel}>SUBSCRIPTION</Text>}
        </View>
      </View>
    </Swipeable>
  );

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.title}>LEDGER</Text>
          <Text style={styles.subtitle}>Track, tag and manage every transaction in one place.</Text>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>New Transaction</Text>
          <View style={styles.typeRow}>
            {TRANSACTION_TYPES.map((type) => (
              <TouchableOpacity
                key={type}
                style={[styles.typeButton, formType === type && styles.typeButtonActive]}
                onPress={() => setFormType(type)}
              >
                <Text style={[styles.typeText, formType === type && styles.typeTextActive]}>{type.toUpperCase()}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.inputRow}>
            <TextInput
              placeholder="Title"
              placeholderTextColor={PRO_DARK_THEME.colors.textMuted}
              style={styles.input}
              value={formTitle}
              onChangeText={setFormTitle}
            />
            <TextInput
              placeholder="Amount"
              placeholderTextColor={PRO_DARK_THEME.colors.textMuted}
              style={styles.input}
              keyboardType="numeric"
              value={formAmount}
              onChangeText={setFormAmount}
            />
          </View>

          <View style={styles.inputRow}>
            <TextInput
              placeholder="Category"
              placeholderTextColor={PRO_DARK_THEME.colors.textMuted}
              style={styles.input}
              value={formCategory}
              onChangeText={setFormCategory}
            />
            <TextInput
              placeholder="Tag"
              placeholderTextColor={PRO_DARK_THEME.colors.textMuted}
              style={styles.input}
              value={formTag}
              onChangeText={setFormTag}
            />
          </View>

          <View style={styles.inputRow}>
            <TextInput
              placeholder="Account"
              placeholderTextColor={PRO_DARK_THEME.colors.textMuted}
              style={styles.input}
              value={formAccount}
              onChangeText={setFormAccount}
            />
            <TouchableOpacity
              style={[styles.togglePill, formSubscription && styles.togglePillActive]}
              onPress={() => setFormSubscription((current) => !current)}
            >
              <Text style={[styles.toggleText, formSubscription && styles.toggleTextActive]}>Subscription</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.submitButton} onPress={handleAddTransaction}>
            <Text style={styles.submitButtonText}>Add Transaction</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.filterCard}>
          <Text style={styles.sectionTitle}>Filter & search</Text>
          <TextInput
            placeholder="Search by title, category, tag or account"
            placeholderTextColor={PRO_DARK_THEME.colors.textMuted}
            style={styles.input}
            value={searchText}
            onChangeText={setSearchText}
          />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.accountScroll} contentContainerStyle={{ paddingVertical: 10 }}>
            {accountOptions.map((account) => (
              <TouchableOpacity
                key={account}
                style={[styles.accountPill, selectedAccount === account && styles.accountPillActive]}
                onPress={() => setSelectedAccount(account)}
              >
                <Text style={[styles.accountText, selectedAccount === account && styles.accountTextActive]}>{account}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.listContainer}>
          <FlashList
            data={filteredTransactions}
            renderItem={renderItem}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 150 }}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: PRO_DARK_THEME.colors.background },
  content: { paddingBottom: 24 },
  header: { padding: 20, paddingTop: 60, paddingBottom: 6 },
  title: { fontFamily: PRO_DARK_THEME.typography.heading, fontSize: 28, color: PRO_DARK_THEME.colors.text, fontWeight: '700' },
  subtitle: { fontFamily: PRO_DARK_THEME.typography.body, fontSize: 14, color: PRO_DARK_THEME.colors.textMuted, marginTop: 8 },
  formCard: { marginHorizontal: 20, marginTop: 20, borderRadius: 18, padding: 20, backgroundColor: PRO_DARK_THEME.colors.surface, borderWidth: 0.5, borderColor: PRO_DARK_THEME.colors.border },
  sectionTitle: { fontFamily: PRO_DARK_THEME.typography.body, fontSize: 14, color: PRO_DARK_THEME.colors.textMuted, marginBottom: 12, letterSpacing: 1, fontWeight: '700' },
  typeRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  typeButton: { flex: 1, borderRadius: 12, paddingVertical: 12, backgroundColor: PRO_DARK_THEME.colors.background, marginRight: 10, borderWidth: 0.5, borderColor: PRO_DARK_THEME.colors.border },
  typeButtonActive: { backgroundColor: PRO_DARK_THEME.colors.primary, borderColor: PRO_DARK_THEME.colors.primary },
  typeText: { textAlign: 'center', fontFamily: PRO_DARK_THEME.typography.body, color: PRO_DARK_THEME.colors.textMuted, fontWeight: '600' },
  typeTextActive: { color: PRO_DARK_THEME.colors.background },
  inputRow: { flexDirection: 'row', gap: 12, marginBottom: 14 },
  input: { flex: 1, borderRadius: 12, paddingVertical: 14, paddingHorizontal: 16, backgroundColor: PRO_DARK_THEME.colors.background, color: PRO_DARK_THEME.colors.text, fontFamily: PRO_DARK_THEME.typography.body, borderWidth: 0.5, borderColor: PRO_DARK_THEME.colors.border },
  togglePill: { flex: 1, borderRadius: 12, paddingVertical: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: PRO_DARK_THEME.colors.background, borderWidth: 0.5, borderColor: PRO_DARK_THEME.colors.border },
  togglePillActive: { backgroundColor: PRO_DARK_THEME.colors.success, borderColor: PRO_DARK_THEME.colors.success },
  toggleText: { fontFamily: PRO_DARK_THEME.typography.body, color: PRO_DARK_THEME.colors.textMuted, fontWeight: '600' },
  toggleTextActive: { color: PRO_DARK_THEME.colors.background },
  submitButton: { marginTop: 8, borderRadius: 14, paddingVertical: 16, backgroundColor: PRO_DARK_THEME.colors.primary, alignItems: 'center' },
  submitButtonText: { color: PRO_DARK_THEME.colors.background, fontFamily: PRO_DARK_THEME.typography.body, fontWeight: '700', letterSpacing: 0.6 },
  filterCard: { marginHorizontal: 20, marginTop: 20, borderRadius: 18, padding: 20, backgroundColor: PRO_DARK_THEME.colors.surface, borderWidth: 0.5, borderColor: PRO_DARK_THEME.colors.border },
  accountScroll: { marginTop: 8 },
  accountPill: { paddingVertical: 10, paddingHorizontal: 18, borderRadius: 18, backgroundColor: PRO_DARK_THEME.colors.background, borderWidth: 0.5, borderColor: PRO_DARK_THEME.colors.border, marginRight: 10 },
  accountPillActive: { backgroundColor: PRO_DARK_THEME.colors.primary, borderColor: PRO_DARK_THEME.colors.primary },
  accountText: { color: PRO_DARK_THEME.colors.textMuted, fontFamily: PRO_DARK_THEME.typography.body, fontWeight: '600' },
  accountTextActive: { color: PRO_DARK_THEME.colors.background },
  listContainer: { marginTop: 20, marginHorizontal: 20 },
  itemContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', padding: 18, backgroundColor: PRO_DARK_THEME.colors.surface, borderRadius: 16 },
  itemLeft: { flex: 1, paddingRight: 12 },
  itemRight: { alignItems: 'flex-end', minWidth: 130 },
  itemTitle: { fontFamily: PRO_DARK_THEME.typography.body, fontSize: 16, color: PRO_DARK_THEME.colors.text, fontWeight: '700', marginBottom: 6 },
  itemMeta: { fontFamily: PRO_DARK_THEME.typography.body, fontSize: 12, color: PRO_DARK_THEME.colors.textMuted, marginBottom: 8 },
  itemDate: { fontFamily: PRO_DARK_THEME.typography.body, fontSize: 12, color: PRO_DARK_THEME.colors.textMuted },
  itemAmount: { fontFamily: PRO_DARK_THEME.typography.mono, fontSize: 18, fontWeight: '700' },
  expense: { color: PRO_DARK_THEME.colors.danger },
  income: { color: PRO_DARK_THEME.colors.success },
  cashback: { color: PRO_DARK_THEME.colors.primary },
  subscriptionLabel: { marginTop: 8, paddingVertical: 4, paddingHorizontal: 8, borderRadius: 8, backgroundColor: 'rgba(10, 132, 255, 0.1)', color: PRO_DARK_THEME.colors.primary, fontSize: 10, fontFamily: PRO_DARK_THEME.typography.body, fontWeight: '700' },
  separator: { height: 14 },
  deleteAction: { backgroundColor: PRO_DARK_THEME.colors.danger, justifyContent: 'center', alignItems: 'center', width: 80, height: '100%' },
});
