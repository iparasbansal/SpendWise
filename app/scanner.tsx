import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import { BlurView } from 'expo-blur';
import { SPATIAL_THEME } from '@/src/theme/tokens';
import * as Haptics from 'expo-haptics';

export default function ScannerModal() {
  const [permission, requestPermission] = useCameraPermissions();
  const router = useRouter();
  const [scanned, setScanned] = useState(false);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </Pressable>
      </View>
    );
  }

  const handleBarcodeScanned = ({ type, data }: { type: string; data: string }) => {
    setScanned(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    alert(`Scanned Receipt Code: ${data}`);
    // Simulate deep link handling or API query
    setTimeout(() => {
      router.back();
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <CameraView 
        style={StyleSheet.absoluteFillObject} 
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr", "pdf417"],
        }}
      >
        <View style={styles.overlay}>
           {/* Top blurred nav */}
           <BlurView intensity={SPATIAL_THEME.glass.intensity} tint="dark" style={styles.headerBlur}>
              <Text style={styles.headerText}>SCANNING NEBULA</Text>
              <Pressable onPress={() => router.back()} style={styles.closeBtn}>
                <Text style={styles.closeBtnText}>X</Text>
              </Pressable>
           </BlurView>

           {/* Scanner Reticle */}
           <View style={styles.reticleContainer}>
              <View style={[styles.corner, styles.topLeft]} />
              <View style={[styles.corner, styles.topRight]} />
              <View style={[styles.corner, styles.bottomLeft]} />
              <View style={[styles.corner, styles.bottomRight]} />
           </View>

           <View style={styles.footer}>
             <Text style={styles.instruction}>Align QR code within reticle to auto-scan</Text>
           </View>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: SPATIAL_THEME.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  message: {
    fontFamily: SPATIAL_THEME.typography.regular,
    color: '#fff',
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: SPATIAL_THEME.colors.cyberBlue,
    borderRadius: 8,
  },
  buttonText: {
    fontFamily: SPATIAL_THEME.typography.hero,
    color: '#000',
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
    fontFamily: SPATIAL_THEME.typography.hero,
    color: SPATIAL_THEME.colors.cyberBlue,
    letterSpacing: 4,
    fontSize: 12,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    color: '#FFF',
    fontFamily: SPATIAL_THEME.typography.hero,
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
    borderColor: SPATIAL_THEME.colors.emeraldGreen,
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
    fontFamily: SPATIAL_THEME.typography.regular,
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
  }
});
