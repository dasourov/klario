import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Camera, Image as ImageIcon, FileUp, Sparkles, Check, RefreshCw, Shield } from 'lucide-react-native';
import { AppHeaderMobile } from '../../src/components/mobile/AppHeaderMobile';
import { colors } from '../../src/theme/colors';

export default function ScanScreen() {
  const router = useRouter();
  const [scanningState, setScanningState] = useState<'idle' | 'scanning' | 'success'>('idle');
  const [scannedImage, setScannedImage] = useState<string | null>(null);

  const handleSimulateScan = () => {
    setScanningState('scanning');
    setTimeout(() => {
      setScannedImage('https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=500&q=80');
      setScanningState('success');
    }, 2000);
  };

  const handleReset = () => {
    setScanningState('idle');
    setScannedImage(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppHeaderMobile title="Scanner" subtitle="Document Capture & OCR" />

      <View style={styles.container}>
        {scanningState === 'idle' && (
          <View style={styles.idleContainer}>
            {/* Camera Viewfinder Mock */}
            <View style={styles.viewfinderContainer}>
              <View style={styles.cornerTL} />
              <View style={styles.cornerTR} />
              <View style={styles.cornerBL} />
              <View style={styles.cornerBR} />

              <Camera size={48} color={colors.primary} />
              <Text style={styles.viewfinderText}>
                Align document inside frame
              </Text>
              <Text style={styles.viewfinderSub}>
                Automatic edge detection & Privacy Masking
              </Text>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtonsRow}>
              <TouchableOpacity
                style={styles.primaryScanBtn}
                onPress={handleSimulateScan}
                activeOpacity={0.8}
              >
                <Camera size={20} color="#ffffff" />
                <Text style={styles.primaryScanText}>Capture Photo</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryBtn}
                onPress={handleSimulateScan}
                activeOpacity={0.8}
              >
                <ImageIcon size={18} color={colors.text} />
                <Text style={styles.secondaryBtnText}>Gallery</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryBtn}
                onPress={handleSimulateScan}
                activeOpacity={0.8}
              >
                <FileUp size={18} color={colors.text} />
                <Text style={styles.secondaryBtnText}>PDF File</Text>
              </TouchableOpacity>
            </View>

            {/* Security Note */}
            <View style={styles.securityBox}>
              <Shield size={14} color={colors.primary} />
              <Text style={styles.securityText}>
                Documents are processed on-device with end-to-end privacy shielding.
              </Text>
            </View>
          </View>
        )}

        {scanningState === 'scanning' && (
          <View style={styles.scanningContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.scanningTitle}>AI Document Analysis...</Text>
            <Text style={styles.scanningSub}>
              Detecting language, extracting key dates, and applying privacy masks.
            </Text>
          </View>
        )}

        {scanningState === 'success' && (
          <View style={styles.successContainer}>
            <View style={styles.successBadge}>
              <Check size={24} color="#ffffff" />
            </View>
            <Text style={styles.successTitle}>Scan Complete!</Text>
            <Text style={styles.successSub}>
              Document categorized under <Text style={{ fontWeight: '700' }}>Government</Text>
            </Text>

            <View style={styles.resultCard}>
              <Text style={styles.resultDocTitle}>
                Bescheid über Grundsteuer 2026
              </Text>
              <Text style={styles.resultDocSender}>Stadtverwaltung München</Text>
              <View style={styles.aiTag}>
                <Sparkles size={12} color={colors.primary} />
                <Text style={styles.aiTagText}>Deadline detected: 15.09.2026</Text>
              </View>
            </View>

            <View style={styles.resultActions}>
              <TouchableOpacity
                style={styles.primaryScanBtn}
                onPress={() => router.push('/document/doc-1')}
                activeOpacity={0.8}
              >
                <Text style={styles.primaryScanText}>View Analyzed Document</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.resetBtn}
                onPress={handleReset}
                activeOpacity={0.8}
              >
                <RefreshCw size={16} color={colors.textSecondary} />
                <Text style={styles.resetBtnText}>Scan Another</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  idleContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  viewfinderContainer: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    marginVertical: 12,
    position: 'relative',
  },
  cornerTL: {
    position: 'absolute',
    top: 20,
    left: 20,
    width: 24,
    height: 24,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderColor: colors.primary,
  },
  cornerTR: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 24,
    height: 24,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderColor: colors.primary,
  },
  cornerBL: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    width: 24,
    height: 24,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderColor: colors.primary,
  },
  cornerBR: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 24,
    height: 24,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderColor: colors.primary,
  },
  viewfinderText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginTop: 16,
    marginBottom: 4,
    textAlign: 'center',
  },
  viewfinderSub: {
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'center',
  },
  actionButtonsRow: {
    gap: 10,
  },
  primaryScanBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  primaryScanText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ffffff',
  },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.surface,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  securityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    marginTop: 12,
  },
  securityText: {
    flex: 1,
    fontSize: 11,
    fontWeight: '500',
    color: colors.primary,
  },
  scanningContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  scanningTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginTop: 16,
    marginBottom: 6,
  },
  scanningSub: {
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
  },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  successBadge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.status.completed.text,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  successSub: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 24,
  },
  resultCard: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    marginBottom: 24,
  },
  resultDocTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  resultDocSender: {
    fontSize: 13,
    color: colors.primary,
    marginBottom: 10,
  },
  aiTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  aiTagText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
  resultActions: {
    width: '100%',
    gap: 12,
  },
  resetBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
  },
  resetBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
  },
});
