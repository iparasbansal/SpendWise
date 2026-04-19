import { Tabs } from 'expo-router';
import { BlurView } from 'expo-blur';
import { StyleSheet, Platform } from 'react-native';
import { PRO_DARK_THEME } from '@/src/theme/tokens';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: Platform.OS === 'ios' ? 'transparent' : 'rgba(0, 0, 0, 0.95)',
          borderTopWidth: 0.5,
          borderTopColor: PRO_DARK_THEME.colors.border,
          elevation: 0,
          height: 85,
        },
        tabBarBackground: () =>
          Platform.OS === 'ios' ? (
            <BlurView
              intensity={PRO_DARK_THEME.glass.intensity}
              tint={PRO_DARK_THEME.glass.tint}
              style={StyleSheet.absoluteFill}
            />
          ) : undefined,
        tabBarActiveTintColor: PRO_DARK_THEME.colors.primary,
        tabBarInactiveTintColor: PRO_DARK_THEME.colors.textMuted,
        tabBarLabelStyle: {
          fontFamily: PRO_DARK_THEME.typography.body,
          fontSize: 11,
          fontWeight: '500',
          marginBottom: 5,
        }
      }}>
      <Tabs.Screen name="index" options={{ title: 'Overview' }} />
      <Tabs.Screen name="ledger" options={{ title: 'Ledger' }} />
      <Tabs.Screen name="ai" options={{ title: 'Advisory' }} />
      <Tabs.Screen name="analytics" options={{ title: 'Insights' }} />
    </Tabs>
  );
}
