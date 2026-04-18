import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAppStore } from '@/src/store/useAppStore';
import { SPATIAL_THEME } from '@/src/theme/tokens';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SignInScreen() {
  const login = useAppStore(state => state.login);
  const router = useRouter();
  const [email, setEmail] = useState('');

  const handleAuthenticate = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    login(); // This triggers the root _layout.tsx observer to redirect to (tabs)
    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <Animated.View entering={FadeInDown.duration(600)} style={styles.cardWrapper}>
        <BlurView intensity={40} tint="dark" style={styles.card}>
          <Text style={styles.title}>ACCESS COMMAND</Text>
          <Text style={styles.subtitle}>Enter your credentials to unlock the Spatial interface.</Text>

          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={20} color={SPATIAL_THEME.colors.emeraldGreen} />
            <TextInput 
              placeholder="Email or User ID" 
              placeholderTextColor="rgba(255,255,255,0.4)" 
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
            />
          </View>

          <TouchableOpacity onPress={handleAuthenticate} activeOpacity={0.8} style={styles.authButtonWrapper}>
            <View style={styles.authButton}>
              <Text style={styles.authButtonText}>AUTHENTICATE</Text>
            </View>
          </TouchableOpacity>
        </BlurView>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SPATIAL_THEME.colors.deepSpace,
    justifyContent: 'center',
    padding: 24,
  },
  cardWrapper: {
    borderRadius: SPATIAL_THEME.borderRadii.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 102, 0.3)', // emerald green border glow
  },
  card: {
    padding: 30,
    backgroundColor: 'rgba(5, 5, 5, 0.5)',
  },
  title: {
    fontFamily: SPATIAL_THEME.fonts.hero,
    fontSize: 24,
    color: '#FFF',
    letterSpacing: 2,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: SPATIAL_THEME.fonts.body,
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: SPATIAL_THEME.borderRadii.md,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  input: {
    flex: 1,
    marginLeft: 12,
    color: '#FFF',
    fontFamily: SPATIAL_THEME.fonts.mono,
    fontSize: 14,
  },
  authButtonWrapper: {
    borderRadius: SPATIAL_THEME.borderRadii.md,
    overflow: 'hidden',
    backgroundColor: SPATIAL_THEME.colors.emeraldGreen,
    shadowColor: SPATIAL_THEME.colors.emeraldGreen,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 15,
  },
  authButton: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  authButtonText: {
    fontFamily: SPATIAL_THEME.fonts.label,
    fontSize: 14,
    color: '#000',
    letterSpacing: 2,
  },
});
