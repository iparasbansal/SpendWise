import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { BlurView } from 'expo-blur';
import Animated, { FadeIn, FadeInDown, SlideInUp } from 'react-native-reanimated';
import { SPATIAL_THEME } from '@/src/theme/tokens';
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
      <Animated.View entering={FadeIn.duration(1000)} style={styles.heroGlow} />
      
      <View style={styles.content}>
        <Animated.View entering={SlideInUp.duration(800).springify()} style={styles.branding}>
          <Text style={styles.logo}>SPENDWISE</Text>
          <Text style={styles.tagline}>Spatial Intelligence for Personal Finance</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(800).delay(400)} style={styles.actions}>
          <TouchableOpacity onPress={handleSignIn} activeOpacity={0.8} style={styles.primaryButtonWrapper}>
            <BlurView intensity={30} tint="light" style={styles.primaryButton}>
              <Text style={styles.primaryButtonText}>SIGN IN OR CREATE ACCOUNT</Text>
            </BlurView>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SPATIAL_THEME.colors.deepSpace,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroGlow: {
    position: 'absolute',
    top: -height * 0.2,
    left: -width * 0.5,
    width: width * 2,
    height: width * 2,
    borderRadius: width,
    backgroundColor: SPATIAL_THEME.colors.cyberBlue,
    opacity: 0.15,
    shadowColor: SPATIAL_THEME.colors.cyberBlue,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 100,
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
    fontFamily: SPATIAL_THEME.fonts.hero,
    fontSize: 42,
    color: SPATIAL_THEME.colors.cyberBlue,
    letterSpacing: 2,
    textShadowColor: SPATIAL_THEME.colors.cyberBlue,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
  },
  tagline: {
    fontFamily: SPATIAL_THEME.fonts.mono,
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    marginTop: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  actions: {
    width: '100%',
    alignItems: 'center',
  },
  primaryButtonWrapper: {
    width: '100%',
    borderRadius: SPATIAL_THEME.borderRadii.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0, 240, 255, 0.3)',
  },
  primaryButton: {
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 240, 255, 0.1)',
  },
  primaryButtonText: {
    fontFamily: SPATIAL_THEME.fonts.label,
    fontSize: 14,
    color: '#FFF',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
});
