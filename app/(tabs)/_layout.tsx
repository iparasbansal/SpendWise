import { Tabs } from 'expo-router';
import { BlurView } from 'expo-blur';
import { StyleSheet, Platform } from 'react-native';
import { SPATIAL_THEME } from '@/src/theme/tokens';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: Platform.OS === 'ios' ? 'transparent' : 'rgba(5, 5, 5, 0.95)',
          borderTopWidth: 0,
          elevation: 0,
          height: 85,
        },
        tabBarBackground: () =>
          Platform.OS === 'ios' ? (
            <BlurView
              intensity={SPATIAL_THEME.glass.intensity}
              tint={SPATIAL_THEME.glass.tint}
              style={StyleSheet.absoluteFill}
            />
          ) : undefined,
        tabBarActiveTintColor: SPATIAL_THEME.colors.cyberBlue,
        tabBarInactiveTintColor: 'rgba(255,255,255,0.4)',
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Command',
        }}
      />
      <Tabs.Screen
        name="ledger"
        options={{
          title: 'Ledger',
        }}
      />
      <Tabs.Screen
        name="ai"
        options={{
          title: 'Brain',
        }}
      />
    </Tabs>
  );
}
