import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { BlurView } from 'expo-blur';
import { SPATIAL_THEME } from '@/src/theme/tokens';
import * as Haptics from 'expo-haptics';
import { Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function AIBrainScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>AI BRAIN</Text>
        </View>

        <View style={styles.cardsContainer}>
          {/* Predictive Card 1 */}
          <BlurView intensity={SPATIAL_THEME.glass.intensity} tint="dark" style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Behavioral Nudge</Text>
              <View style={styles.dot} />
            </View>
            <Text style={styles.cardText}>
              At this rate, you'll save <Text style={styles.highlight}>₹5,000 less</Text> this month than last. Reconsider discretionary spending this weekend.
            </Text>
          </BlurView>

          {/* Frictionless Capture Button area */}
          <View style={styles.captureContainer}>
             <Pressable 
                style={({pressed}) => [styles.captureBtn, pressed && styles.captureBtnPressed]}
                onPress={() => {
                  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                  router.push('/scanner');
                }}
             >
                <Text style={styles.captureBtnText}>SCAN RECEIPT / QR</Text>
             </Pressable>
          </View>
          
          <BlurView intensity={SPATIAL_THEME.glass.intensity} tint="dark" style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Subscription Leak</Text>
            </View>
            <Text style={styles.cardText}>
              You have 2 inactive subscriptions costing ₹1,500/mo. Tap to cancel them via UPI mandate.
            </Text>
          </BlurView>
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
  title: {
    fontFamily: SPATIAL_THEME.typography.hero,
    fontSize: 12,
    letterSpacing: 4,
    color: 'rgba(255,255,255,0.5)',
    fontWeight: '900',
  },
  cardsContainer: {
    gap: 24,
  },
  card: {
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
    overflow: 'hidden',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontFamily: SPATIAL_THEME.typography.thin,
    fontSize: 14,
    letterSpacing: 1,
    color: SPATIAL_THEME.colors.cyberBlue,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: SPATIAL_THEME.colors.cyberBlue,
    shadowColor: SPATIAL_THEME.colors.cyberBlue,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
  },
  cardText: {
    fontFamily: SPATIAL_THEME.typography.regular,
    fontSize: 18,
    color: '#FFF',
    lineHeight: 28,
  },
  highlight: {
    color: SPATIAL_THEME.colors.bloodRed,
    fontFamily: SPATIAL_THEME.typography.hero,
  },
  captureContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  captureBtn: {
    width: '100%',
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(0, 240, 255, 0.1)',
    borderWidth: 1,
    borderColor: SPATIAL_THEME.colors.cyberBlue,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: SPATIAL_THEME.colors.cyberBlue,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  captureBtnPressed: {
    backgroundColor: 'rgba(0, 240, 255, 0.2)',
  },
  captureBtnText: {
    fontFamily: SPATIAL_THEME.typography.hero,
    fontSize: 14,
    color: SPATIAL_THEME.colors.cyberBlue,
    letterSpacing: 2,
  }
});
