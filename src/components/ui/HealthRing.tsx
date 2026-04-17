import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import {
  Canvas,
  Path,
  Skia,
  SweepGradient,
  vec,
  Shadow,
  MixBlendMode,
} from '@shopify/react-native-skia';
import {
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  withSpring,
  Easing,
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const size = width * 0.8;
const strokeWidth = 20;
const radius = (size - strokeWidth) / 2;
const center = { x: size / 2, y: size / 2 };

interface HealthRingProps {
  spent: number;
  budget: number;
}

export const HealthRing = ({ spent, budget }: HealthRingProps) => {
  const isOverspent = spent > budget;
  const progress = Math.min(spent / budget, 1);
  
  const pulse = useSharedValue(1);

  useEffect(() => {
    if (isOverspent) {
      pulse.value = withRepeat(
        withSequence(
          withTiming(1.5, { duration: 500, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 500, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
    } else {
      pulse.value = withRepeat(
        withSequence(
          withTiming(1.1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
    }
  }, [isOverspent]);

  const path = Skia.Path.Make();
  path.addArc(
    { x: strokeWidth / 2, y: strokeWidth / 2, width: size - strokeWidth, height: size - strokeWidth },
    -90,
    360 * progress
  );

  const colors = isOverspent 
    ? ['#FF003C', '#990024', '#FF003C'] // Bleeding Red
    : ['#00F0FF', '#00FF66', '#00F0FF']; // Cyber Blue to Emerald Green

  return (
    <View style={styles.container}>
      <Canvas style={{ width: size, height: size }}>
        <Path
          path={path}
          strokeWidth={strokeWidth}
          style="stroke"
          strokeCap="round"
        >
          <SweepGradient
            c={vec(center.x, center.y)}
            colors={colors}
          />
          <Shadow 
            dx={0} 
            dy={0} 
            blur={isOverspent ? 20 : 10} 
            color={isOverspent ? '#FF003C' : '#00F0FF'} 
          />
        </Path>
      </Canvas>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
