import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Mail, KeyRound, ArrowLeft, ArrowRight, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react-native';
import { useAuth } from '../src/context/AuthContext';
import { colors } from '../src/theme/colors';

export default function VerifyEmailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ email?: string }>();
  const { verifyEmail, resendVerification } = useAuth();

  const [email, setEmail] = useState<string>(params.email || '');
  const [code, setCode] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [resending, setResending] = useState<boolean>(false);
  const [verifiedSuccess, setVerifiedSuccess] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const handleVerify = async () => {
    setErrorMessage(null);
    setInfoMessage(null);
    const cleanCode = code.trim();

    if (!cleanCode || cleanCode.length !== 6) {
      setErrorMessage('Please enter the 6-digit verification code sent to your email.');
      return;
    }

    setLoading(true);
    try {
      const res = await verifyEmail(cleanCode);
      setLoading(false);

      if (res.success) {
        setVerifiedSuccess(true);
      } else {
        setErrorMessage(res.error || 'Invalid or expired verification code. Please check and try again.');
      }
    } catch (err: any) {
      setLoading(false);
      setErrorMessage(err?.message || 'An unexpected error occurred during verification.');
    }
  };

  const handleResend = async () => {
    setErrorMessage(null);
    setInfoMessage(null);

    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please provide a valid email address to resend the code.');
      return;
    }

    setResending(true);
    try {
      const res = await resendVerification(email.trim());
      setResending(false);

      if (res.success) {
        setInfoMessage(res.message || 'A new 6-digit verification code has been sent to your email.');
      } else {
        setErrorMessage(res.error || 'Could not resend verification code. Please try again.');
      }
    } catch {
      setResending(false);
      setErrorMessage('Failed to resend code due to network connection.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.innerWrapper}>
            {/* Top Navigation Bar: Circular Back Button & Centered App Title */}
            <View style={styles.topNavBar}>
              <TouchableOpacity
                style={styles.iconCircleBtn}
                onPress={() => router.replace('/login')}
                activeOpacity={0.8}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <ArrowLeft size={18} color={colors.text} />
              </TouchableOpacity>

              <Text style={styles.appName}>Klario</Text>

              <View style={styles.stepChip}>
                <Text style={styles.stepChipText}>Verification</Text>
              </View>
            </View>

            {/* Header Title & Subtitle */}
            <View style={styles.header}>
              <Text style={styles.title}>Enter Activation Code 📩</Text>
              <Text style={styles.subtitle}>
                We sent a 6-digit verification code to{' '}
                <Text style={styles.emailHighlight}>{email || 'your email'}</Text>.
              </Text>
            </View>

            {/* Success Card or Form Box */}
            {verifiedSuccess ? (
              <View style={styles.successCard}>
                <CheckCircle2 size={48} color={colors.primary} style={{ marginBottom: 12 }} />
                <Text style={styles.successTitle}>Account Activated! 🎉</Text>
                <Text style={styles.successSubtitle}>
                  Your email address has been verified successfully. You can now sign in to your account.
                </Text>

                <TouchableOpacity
                  style={[styles.submitBtn, { width: '100%', marginTop: 20 }]}
                  onPress={() =>
                    router.replace({
                      pathname: '/login' as any,
                      params: { email: email.trim() },
                    })
                  }
                  activeOpacity={0.85}
                >
                  <Text style={styles.submitBtnText}>Continue to Sign In</Text>
                  <ArrowRight size={18} color="#ffffff" />
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.formCard}>
                {/* In-App Error Alert Banner */}
                {errorMessage && (
                  <View style={styles.errorBanner}>
                    <AlertCircle size={18} color={colors.status.actionRequired.text} style={styles.errorIcon} />
                    <Text style={styles.errorText}>{errorMessage}</Text>
                  </View>
                )}

                {/* In-App Info Alert Banner */}
                {infoMessage && (
                  <View style={styles.infoBanner}>
                    <CheckCircle2 size={18} color={colors.status.completed.text} style={styles.infoIcon} />
                    <Text style={styles.infoText}>{infoMessage}</Text>
                  </View>
                )}

                {/* Email Address Display/Edit if not passed in params */}
                {!params.email && (
                  <View style={styles.inputGroup}>
                    <Text style={styles.label}>Registered Email Address</Text>
                    <View style={styles.inputWrapper}>
                      <Mail size={18} color={colors.textMuted} style={styles.inputIcon} />
                      <TextInput
                        style={styles.input}
                        placeholder="name@example.com"
                        placeholderTextColor={colors.textMuted}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        value={email}
                        onChangeText={(val) => {
                          setEmail(val);
                          if (errorMessage) setErrorMessage(null);
                        }}
                      />
                    </View>
                  </View>
                )}

                {/* 6-Digit Code Field */}
                <View style={styles.inputGroup}>
                  <Text style={styles.label}>6-Digit Verification Code</Text>
                  <View style={styles.inputWrapper}>
                    <KeyRound size={18} color={colors.textMuted} style={styles.inputIcon} />
                    <TextInput
                      style={[styles.input, styles.codeInput]}
                      placeholder="123456"
                      placeholderTextColor={colors.textMuted}
                      keyboardType="number-pad"
                      maxLength={6}
                      value={code}
                      onChangeText={(val) => {
                        setCode(val);
                        if (errorMessage) setErrorMessage(null);
                      }}
                    />
                  </View>
                  <Text style={styles.helperText}>Check your inbox (or backend terminal in console mode)</Text>
                </View>

                {/* Submit Button */}
                <TouchableOpacity
                  style={styles.submitBtn}
                  onPress={handleVerify}
                  disabled={loading}
                  activeOpacity={0.85}
                >
                  {loading ? (
                    <ActivityIndicator color="#ffffff" />
                  ) : (
                    <>
                      <Text style={styles.submitBtnText}>Verify & Activate Account</Text>
                      <CheckCircle2 size={18} color="#ffffff" />
                    </>
                  )}
                </TouchableOpacity>

                {/* Resend Link */}
                <TouchableOpacity
                  style={styles.resendBtn}
                  onPress={handleResend}
                  disabled={resending}
                  activeOpacity={0.8}
                >
                  {resending ? (
                    <ActivityIndicator size="small" color={colors.primary} />
                  ) : (
                    <Text style={styles.resendText}>Didn't receive code? Resend Code</Text>
                  )}
                </TouchableOpacity>
              </View>
            )}

            {/* Security Note */}
            <View style={styles.securityNote}>
              <ShieldCheck size={16} color={colors.primary} style={styles.securityIcon} />
              <Text style={styles.securityText}>
                Protected by End-to-End Encryption & Privacy Shield
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  innerWrapper: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  topNavBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  iconCircleBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  appName: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: 0.5,
  },
  stepChip: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  stepChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 12,
  },
  emailHighlight: {
    fontWeight: '700',
    color: colors.text,
  },
  formCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: 24,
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
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.status.completed.bg,
    borderWidth: 1,
    borderColor: colors.status.completed.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 16,
  },
  infoIcon: {
    marginRight: 10,
    flexShrink: 0,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: colors.status.completed.text,
    lineHeight: 18,
  },
  successCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 28,
    borderWidth: 1,
    borderColor: colors.borderLight,
    alignItems: 'center',
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    height: 48,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
    fontWeight: '400',
    color: colors.text,
    fontFamily: Platform.select({
      ios: 'System',
      android: 'sans-serif',
      default: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    }),
  },
  codeInput: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 4,
  },
  helperText: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 6,
  },
  submitBtn: {
    height: 50,
    backgroundColor: colors.primary,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
  submitBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ffffff',
  },
  resendBtn: {
    alignItems: 'center',
    marginTop: 16,
    paddingVertical: 4,
  },
  resendText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
  },
  securityIcon: {
    marginRight: 6,
  },
  securityText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary,
  },
});
