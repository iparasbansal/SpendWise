import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import { BlurView } from 'expo-blur';
import { useAppStore } from '@/src/store/useAppStore';
import { PRO_DARK_THEME } from '@/src/theme/tokens';
import * as Haptics from 'expo-haptics';

const parseReceiptData = (data: string) => {
  try {
    const parsed = JSON.parse(data);
    return {
      id: parsed.id || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      amount: Number(parsed.amount) || 0,
      title: parsed.title || 'Scanned Transaction',
      category: parsed.category || 'Uncategorized',
      type: parsed.type || 'expense',
      account: parsed.account || 'Main Wallet',
      tag: parsed.tag || 'receipt',
      isSubscription: parsed.isSubscription || false,
      isRecurring: parsed.isRecurring || false,
      date: parsed.date || new Date().toISOString(),
    };
  } catch {
    const values = data.split(/[;,|\n]/).reduce<Record<string, string>>((acc, part) => {
      const [key, value] = part.split(/[:=]/).map((item) => item.trim());
      if (key && value) acc[key.toLowerCase()] = value;
      return acc;
    }, {});

    return {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      amount: Number(values.amount || values.total || 0),
      title: values.title || values.merchant || 'Scanned Transaction',
      category: values.category || 'Uncategorized',
      type: (values.type as any) || 'expense',
      account: values.account || 'Main Wallet',
      tag: values.tag || 'receipt',
      isSubscription: values.subscription === 'true' || false,
      isRecurring: values.recurring === 'true' || false,
      date: values.date || new Date().toISOString(),
    };
  }
};

export default function ScannerModal() {
  const [permission, requestPermission] = useCameraPermissions();
  const router = useRouter();
  const [scanned, setScanned] = useState(false);
  const addTransaction = useAppStore((state) => state.addTransaction);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>Camera permission required for document scanning</Text>
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </Pressable>
      </View>
    );
  }

  const handleBarcodeScanned = ({ data }: { type: string; data: string }) => {
    setScanned(true);
    const tx = parseReceiptData(data);
    if (tx.amount <= 0) {
      Alert.alert('Scan failed', 'Unable to extract transaction details from this receipt.');
      setTimeout(() => router.back(), 1200);
      return;
    }

    addTransaction(tx);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert('Receipt added', `Recorded ${tx.title} for ₹${tx.amount}`);

    setTimeout(() => {
      router.back();
    }, 1200);
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['qr', 'pdf417'],
        }}
      >
        <View style={styles.overlay}>
           <BlurView intensity={PRO_DARK_THEME.glass.intensity} tint={PRO_DARK_THEME.glass.tint} style={styles.headerBlur}>
              <Text style={styles.headerText}>DOCUMENT SCANNER</Text>
              <Pressable onPress={() => router.back()} style={styles.closeBtn}>
                <Text style={styles.closeBtnText}>×</Text>
              </Pressable>
           </BlurView>

           <View style={styles.reticleContainer}>
              <View style={[styles.corner, styles.topLeft]} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
           </View>

           <View style={styles.footer}>
             <Text style={styles.instruction}>Position receipt QR code inside the frame to import it.</Text>
           </View>
        </View>
      </CameraView>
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
  message: {
    fontFamily: PRO_DARK_THEME.typography.body,
    color: PRO_DARK_THEME.colors.text,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: PRO_DARK_THEME.colors.primary,
    borderRadius: 8,
  },
  buttonText: {
    fontFamily: PRO_DARK_THEME.typography.body,
    color: PRO_DARK_THEME.colors.background,
    fontWeight: '600',
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  headerBlur: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerText: {
    fontFamily: PRO_DARK_THEME.typography.heading,
    color: PRO_DARK_THEME.colors.primary,
    letterSpacing: 1,
    fontSize: 14,
    fontWeight: '700',
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: PRO_DARK_THEME.colors.surface,
    borderWidth: 1,
    borderColor: PRO_DARK_THEME.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    color: PRO_DARK_THEME.colors.text,
    fontFamily: PRO_DARK_THEME.typography.body,
    fontSize: 16,
    fontWeight: '600',
  },
  reticleContainer: {
    width: 250,
    height: 250,
    alignSelf: 'center',
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: PRO_DARK_THEME.colors.success,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
  },
  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
  },
  footer: {
    padding: 40,
    alignItems: 'center',
  },
  instruction: {
    fontFamily: PRO_DARK_THEME.typography.body,
    color: PRO_DARK_THEME.colors.textMuted,
    fontSize: 14,
    textAlign: 'center',
  }
});
