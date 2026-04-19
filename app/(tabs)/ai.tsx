import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { PRO_DARK_THEME } from '@/src/theme/tokens';
import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function AdvisoryScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>ADVISORY</Text>
        </View>

        <View style={styles.cardsContainer}>
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.headerLeft}>
                <Ionicons name="trending-down" size={18} color={PRO_DARK_THEME.colors.primary} />
                <Text style={styles.cardTitle}>SPENDING TRAJECTORY</Text>
              </View>
            </View>
            <Text style={styles.cardText}>
              Projected monthly savings are down by ₹5,000. Re-evaluating weekend dining expenses is recommended.
            </Text>
          </View>

          <Pressable 
            style={({pressed}) => [styles.captureBtn, pressed && styles.captureBtnPressed]}
            onPress={() => {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              router.push('/scanner');
            }}
          >
            <Ionicons name="scan" size={20} color={PRO_DARK_THEME.colors.text} style={{marginRight: 10}} />
            <Text style={styles.captureBtnText}>Scan Document</Text>
          </Pressable>
          
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.headerLeft}>
                <Ionicons name="warning" size={18} color={PRO_DARK_THEME.colors.danger} />
                <Text style={[styles.cardTitle, { color: PRO_DARK_THEME.colors.danger }]}>SUBSCRIPTION LEAK</Text>
              </View>
            </View>
            <Text style={styles.cardText}>
              2 inactive subscriptions identified (₹1,500/mo overhead). Action required to revoke UPI mandates.
            </Text>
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
  title: { fontFamily: PRO_DARK_THEME.typography.heading, fontSize: 28, color: PRO_DARK_THEME.colors.text, fontWeight: '700' },
  cardsContainer: { gap: 16 },
  card: { borderRadius: 16, padding: 20, backgroundColor: PRO_DARK_THEME.colors.surface, borderWidth: 0.5, borderColor: PRO_DARK_THEME.colors.border },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardTitle: { fontFamily: PRO_DARK_THEME.typography.body, fontSize: 12, letterSpacing: 1, color: PRO_DARK_THEME.colors.textMuted, fontWeight: '600' },
  cardText: { fontFamily: PRO_DARK_THEME.typography.body, fontSize: 16, color: PRO_DARK_THEME.colors.text, lineHeight: 24 },
  captureBtn: { flexDirection: 'row', width: '100%', height: 56, borderRadius: 12, backgroundColor: PRO_DARK_THEME.colors.surfaceHighlight, justifyContent: 'center', alignItems: 'center', marginVertical: 8 },
  captureBtnPressed: { opacity: 0.8 },
  captureBtnText: { fontFamily: PRO_DARK_THEME.typography.body, fontSize: 16, color: PRO_DARK_THEME.colors.text, fontWeight: '600' }
});
