import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn, FadeInDown, SlideInUp } from 'react-native-reanimated';
import { PRO_DARK_THEME } from '@/src/theme/tokens';
import * as Haptics from 'expo-haptics';

const { width, height } = Dimensions.get('window');

export default function LandingScreen() {
  const router = useRouter();

  const handleSignIn = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/(auth)/sign-in');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Animated.View entering={SlideInUp.duration(800).springify()} style={styles.branding}>
          <Text style={styles.logo}>SPENDWISE</Text>
          <Text style={styles.tagline}>SECURE ACCESS</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(800).delay(400)} style={styles.actions}>
          <TouchableOpacity onPress={handleSignIn} activeOpacity={0.8} style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>SIGN IN OR CREATE ACCOUNT</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PRO_DARK_THEME.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    paddingTop: height * 0.25,
    paddingBottom: height * 0.1,
  },
  branding: {
    alignItems: 'center',
  },
  logo: {
    fontFamily: PRO_DARK_THEME.typography.heading,
    fontSize: 42,
    color: PRO_DARK_THEME.colors.primary,
    letterSpacing: 2,
    fontWeight: '800',
  },
  tagline: {
    fontFamily: PRO_DARK_THEME.typography.body,
    fontSize: 12,
    color: PRO_DARK_THEME.colors.textMuted,
    marginTop: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  actions: {
    width: '100%',
    alignItems: 'center',
  },
  primaryButton: {
    width: '100%',
    paddingVertical: 20,
    borderRadius: 12,
    backgroundColor: PRO_DARK_THEME.colors.surface,
    borderWidth: 0.5,
    borderColor: PRO_DARK_THEME.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontFamily: PRO_DARK_THEME.typography.body,
    fontSize: 14,
    color: PRO_DARK_THEME.colors.text,
    letterSpacing: 1,
    textTransform: 'uppercase',
    fontWeight: '700',
  },
});
