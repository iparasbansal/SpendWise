import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  withSpring,
  useAnimatedStyle,
  Easing,
} from 'react-native-reanimated';
import { PRO_DARK_THEME } from '@/src/theme/tokens';

const { width } = Dimensions.get('window');
const size = width * 0.8;
const strokeWidth = 20;

interface HealthRingProps {
  spent: number;
  budget: number;
  color?: string;
}

export const HealthRing = ({ spent, budget, color }: HealthRingProps) => {
  const isOverspent = spent > budget;
  const pulse = useSharedValue(1);

  useEffect(() => {
    if (isOverspent) {
      pulse.value = withRepeat(
        withSequence(
          withTiming(1.1, { duration: 500, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 500, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
    } else {
      pulse.value = withRepeat(
        withSequence(
          withTiming(1.05, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
    }
  }, [isOverspent]);

  const animatedStyle = useAnimatedStyle(() => {
     return {
        transform: [{ scale: pulse.value }]
     }
  });

  const ringColor = color || (isOverspent ? PRO_DARK_THEME.colors.danger : PRO_DARK_THEME.colors.primary);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.ring, {
        borderColor: ringColor,
        shadowColor: ringColor,
      }, animatedStyle]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    width: size,
    height: size,
    borderRadius: size / 2,
    borderWidth: strokeWidth,
    backgroundColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 15,
  }
});
