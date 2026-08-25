import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Image,
  ActivityIndicator,
  ScrollView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  Camera,
  Image as ImageIcon,
  FileUp,
  Sparkles,
  Check,
  RefreshCw,
  Shield,
  AlertCircle,
  FileText,
  Eye,
} from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { AppHeaderMobile } from '../../src/components/mobile/AppHeaderMobile';
import { colors } from '../../src/theme/colors';

export default function ScanScreen() {
  const router = useRouter();
  const [scanningState, setScanningState] = useState<'idle' | 'scanning' | 'success'>('idle');
  const [scannedImage, setScannedImage] = useState<string | null>(null);
  const [documentName, setDocumentName] = useState<string>('Document');
  const [fileType, setFileType] = useState<'image' | 'pdf'>('image');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // 1. Capture Photo with Camera
  const handleCaptureCamera = async () => {
    setErrorMessage(null);
    try {
      const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
      if (!permissionResult.granted) {
        setErrorMessage('Camera access permission is required to capture photos.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        quality: 0.85,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const captured = result.assets[0];
        setScannedImage(captured.uri);
        setFileType('image');
        startDocumentAnalysis(captured.uri, 'Camera Capture Scan.jpg');
      }
    } catch {
      setErrorMessage('Could not open camera interface. Please try gallery or file upload.');
    }
  };

  // 2. Select Photo from Photo Gallery
  const handlePickGallery = async () => {
    setErrorMessage(null);
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        setErrorMessage('Photo Library permission is required to select images from gallery.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 0.85,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const selected = result.assets[0];
        const name = selected.fileName || 'Gallery Image.jpg';
        setScannedImage(selected.uri);
        setFileType('image');
        startDocumentAnalysis(selected.uri, name);
      }
    } catch {
      setErrorMessage('Could not open photo gallery. Please try again.');
    }
  };

  // 3. Select Document from PDF/Files
  const handlePickPdf = async () => {
    setErrorMessage(null);
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'application/*', 'image/*'],
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const file = result.assets[0];
        const isPdf = file.mimeType?.includes('pdf') || file.name.toLowerCase().endsWith('.pdf');
        setScannedImage(file.uri);
        setFileType(isPdf ? 'pdf' : 'image');
        startDocumentAnalysis(file.uri, file.name || 'PDF Document.pdf');
      }
    } catch {
      setErrorMessage('Could not open file manager. Please try again.');
    }
  };

  // Processing Animation Sequence
  const startDocumentAnalysis = (uri: string, name: string) => {
    setDocumentName(name);
    setScanningState('scanning');

    setTimeout(() => {
      setScanningState('success');
    }, 1800);
  };

  const handleReset = () => {
    setScanningState('idle');
    setScannedImage(null);
    setDocumentName('Document');
    setErrorMessage(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppHeaderMobile title="Scanner" subtitle="Document Capture & AI OCR" />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Error Alert Banner */}
        {errorMessage && (
          <View style={styles.errorBanner}>
            <AlertCircle size={18} color={colors.status.actionRequired.text} style={styles.errorIcon} />
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        )}

        {/* IDLE STATE: Viewfinder & Options */}
        {scanningState === 'idle' && (
          <View style={styles.idleContainer}>
            {/* Viewfinder Mock */}
            <View style={styles.viewfinderContainer}>
              <View style={styles.cornerTL} />
              <View style={styles.cornerTR} />
              <View style={styles.cornerBL} />
              <View style={styles.cornerBR} />

              <Camera size={44} color={colors.primary} />
              <Text style={styles.viewfinderText}>Align document or upload file</Text>
              <Text style={styles.viewfinderSub}>
                Supports Camera, Photo Gallery, and PDF Files
              </Text>
            </View>

            {/* Action Buttons: Camera, Gallery, PDF */}
            <View style={styles.actionButtonsRow}>
              {/* Capture Photo Button */}
              <TouchableOpacity
                style={styles.primaryScanBtn}
                onPress={handleCaptureCamera}
                activeOpacity={0.85}
              >
                <Camera size={20} color="#ffffff" />
                <Text style={styles.primaryScanText}>Capture Photo</Text>
              </TouchableOpacity>

              {/* Gallery Button */}
              <TouchableOpacity
                style={styles.secondaryBtn}
                onPress={handlePickGallery}
                activeOpacity={0.85}
              >
                <ImageIcon size={18} color={colors.primary} />
                <Text style={styles.secondaryBtnText}>Gallery</Text>
              </TouchableOpacity>

              {/* PDF File Button */}
              <TouchableOpacity
                style={styles.secondaryBtn}
                onPress={handlePickPdf}
                activeOpacity={0.85}
              >
                <FileUp size={18} color={colors.primary} />
                <Text style={styles.secondaryBtnText}>PDF File</Text>
              </TouchableOpacity>
            </View>

            {/* Security Shield Note */}
            <View style={styles.securityBox}>
              <Shield size={14} color={colors.primary} />
              <Text style={styles.securityText}>
                All images and PDFs are processed with hardware-level privacy shielding.
              </Text>
            </View>
          </View>
        )}

        {/* SCANNING STATE: AI Analysis */}
        {scanningState === 'scanning' && (
          <View style={styles.scanningContainer}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.scanningTitle}>Analyzing {fileType === 'pdf' ? 'PDF File' : 'Image'}...</Text>
            <Text style={styles.fileNameBadge}>{documentName}</Text>
            <Text style={styles.scanningSub}>
              Detecting German text, extracting key deadlines, and applying privacy masks.
            </Text>
          </View>
        )}

        {/* SUCCESS STATE: Analysis Results & Preview */}
        {scanningState === 'success' && (
          <View style={styles.successContainer}>
            <View style={styles.successBadge}>
              <Check size={28} color="#ffffff" strokeWidth={3} />
            </View>
            <Text style={styles.successTitle}>Scan Complete! 🎉</Text>
            <Text style={styles.successSub}>
              Document categorized under <Text style={{ fontWeight: '700', color: colors.text }}>Official Notice</Text>
            </Text>

            {/* Thumbnail / PDF Card Preview */}
            <View style={styles.previewWrapper}>
              {scannedImage && fileType === 'image' ? (
                <Image source={{ uri: scannedImage }} style={styles.previewImage} resizeMode="cover" />
              ) : (
                <View style={styles.pdfPlaceholder}>
                  <FileText size={40} color={colors.primary} />
                  <Text style={styles.pdfNameText}>{documentName}</Text>
                  <Text style={styles.pdfLabel}>PDF Document Ready</Text>
                </View>
              )}
            </View>

            {/* Analyzed Results Card */}
            <View style={styles.resultCard}>
              <Text style={styles.resultDocTitle}>{documentName}</Text>
              <Text style={styles.resultDocSender}>Status: Extracted & Protected</Text>
              <View style={styles.aiTag}>
                <Sparkles size={13} color={colors.primary} />
                <Text style={styles.aiTagText}>AI Detected Deadline: 15 Sept 2026</Text>
              </View>
            </View>

            {/* Next Steps Buttons */}
            <View style={styles.resultActions}>
              <TouchableOpacity
                style={styles.primaryScanBtn}
                onPress={() => router.push('/document/doc-1')}
                activeOpacity={0.85}
              >
                <Eye size={18} color="#ffffff" />
                <Text style={styles.primaryScanText}>View Analyzed Details</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.resetBtn}
                onPress={handleReset}
                activeOpacity={0.8}
              >
                <RefreshCw size={16} color={colors.textSecondary} />
                <Text style={styles.resetBtnText}>Scan Another Document</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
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
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.status.actionRequired.bg,
    borderWidth: 1,
    borderColor: colors.status.actionRequired.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
  },
  errorIcon: {
    marginRight: 10,
    flexShrink: 0,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: colors.status.actionRequired.text,
    lineHeight: 18,
  },
  idleContainer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  viewfinderContainer: {
    flex: 1,
    minHeight: 320,
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    marginVertical: 14,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  cornerTL: {
    position: 'absolute',
    top: 16,
    left: 16,
    width: 24,
    height: 24,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderColor: colors.primary,
    borderTopLeftRadius: 6,
  },
  cornerTR: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 24,
    height: 24,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderColor: colors.primary,
    borderTopRightRadius: 6,
  },
  cornerBL: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    width: 24,
    height: 24,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderColor: colors.primary,
    borderBottomLeftRadius: 6,
  },
  cornerBR: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    width: 24,
    height: 24,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderColor: colors.primary,
    borderBottomRightRadius: 6,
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
    gap: 12,
    marginBottom: 16,
  },
  primaryScanBtn: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    borderRadius: 14,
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
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  secondaryBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  securityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  securityText: {
    flex: 1,
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary,
    lineHeight: 16,
  },
  scanningContainer: {
    minHeight: 320,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 28,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  scanningTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginTop: 16,
    marginBottom: 6,
  },
  fileNameBadge: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 12,
  },
  scanningSub: {
    fontSize: 13,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  successBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.status.completed.text,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    shadowColor: colors.status.completed.text,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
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
    marginBottom: 18,
  },
  previewWrapper: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  pdfPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryLight,
    padding: 16,
  },
  pdfNameText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginTop: 8,
    textAlign: 'center',
  },
  pdfLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    marginTop: 4,
  },
  resultCard: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.borderLight,
    marginBottom: 20,
  },
  resultDocTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  resultDocSender: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  aiTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  aiTagText: {
    fontSize: 12,
    fontWeight: '700',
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
