import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useAppStore } from '@/src/store/useAppStore';
import { PRO_DARK_THEME } from '@/src/theme/tokens';
import * as Haptics from 'expo-haptics';
import * as LocalAuthentication from 'expo-local-authentication';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SignInScreen() {
  const login = useAppStore(state => state.login);
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [bioSupported, setBioSupported] = useState(false);

  useEffect(() => {
    const checkBiometric = async () => {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();
      setBioSupported(hasHardware && isEnrolled);
    };
    checkBiometric();
  }, []);

  const handleAuthenticate = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    login(); // This triggers the root _layout.tsx observer to redirect to (tabs)
    router.replace('/(tabs)');
  };

  const handleBiometricAuth = async () => {
    if (!bioSupported) {
      handleAuthenticate();
      return;
    }

    const result = await LocalAuthentication.authenticateAsync({ promptMessage: 'Unlock SpendWise' });
    if (result.success) {
      handleAuthenticate();
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <Animated.View entering={FadeInDown.duration(600)} style={styles.card}>
        <Text style={styles.title}>SECURE ACCESS</Text>
        <Text style={styles.subtitle}>Enter your credentials to access your financial portfolio.</Text>

        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={20} color={PRO_DARK_THEME.colors.primary} />
          <TextInput
            placeholder="Email or User ID"
            placeholderTextColor={PRO_DARK_THEME.colors.textMuted}
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />
        </View>

        <TouchableOpacity onPress={handleAuthenticate} activeOpacity={0.8} style={styles.authButton}>
          <Text style={styles.authButtonText}>AUTHENTICATE</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleBiometricAuth}
          activeOpacity={0.8}
          style={[styles.authButton, styles.bioButton]}
        >
          <Ionicons name="finger-print" size={18} color={PRO_DARK_THEME.colors.primary} style={{ marginRight: 8 }} />
          <Text style={[styles.authButtonText, styles.bioButtonText]}>{bioSupported ? 'Unlock with Biometrics' : 'Use Secure Unlock'}</Text>
        </TouchableOpacity>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: PRO_DARK_THEME.colors.background,
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    borderRadius: 16,
    padding: 30,
    backgroundColor: PRO_DARK_THEME.colors.surface,
    borderWidth: 0.5,
    borderColor: PRO_DARK_THEME.colors.border,
  },
  title: {
    fontFamily: PRO_DARK_THEME.typography.heading,
    fontSize: 24,
    color: PRO_DARK_THEME.colors.text,
    letterSpacing: 1,
    marginBottom: 8,
    fontWeight: '700',
  },
  subtitle: {
    fontFamily: PRO_DARK_THEME.typography.body,
    fontSize: 14,
    color: PRO_DARK_THEME.colors.textMuted,
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: PRO_DARK_THEME.colors.surfaceHighlight,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 24,
    borderWidth: 0.5,
    borderColor: PRO_DARK_THEME.colors.border,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    color: PRO_DARK_THEME.colors.text,
    fontFamily: PRO_DARK_THEME.typography.body,
    fontSize: 14,
  },
  authButton: {
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    backgroundColor: PRO_DARK_THEME.colors.primary,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  bioButton: {
    marginTop: 14,
    backgroundColor: PRO_DARK_THEME.colors.surfaceHighlight,
    borderColor: PRO_DARK_THEME.colors.border,
    borderWidth: 0.5,
  },
  authButtonText: {
    fontFamily: PRO_DARK_THEME.typography.body,
    fontSize: 14,
    color: PRO_DARK_THEME.colors.background,
    letterSpacing: 1,
    fontWeight: '700',
  },
  bioButtonText: {
    color: PRO_DARK_THEME.colors.primary,
  },
});
