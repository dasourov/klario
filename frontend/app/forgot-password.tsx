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
import { useRouter } from 'expo-router';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  KeyRound,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react-native';
import { useAuth } from '../src/context/AuthContext';
import { colors } from '../src/theme/colors';

type Step = 'EMAIL' | 'CODE' | 'NEW_PASSWORD';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { forgotPassword, verifyResetCode, resetPassword } = useAuth();

  const [step, setStep] = useState<Step>('EMAIL');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const getStepNumber = (): number => {
    if (step === 'EMAIL') return 1;
    if (step === 'CODE') return 2;
    return 3;
  };

  // Step 1: Request 6-digit Reset Code to Email
  const handleSendCode = async () => {
    setErrorMessage(null);
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid registered email address.');
      return;
    }

    setLoading(true);
    try {
      const res = await forgotPassword(email.trim());
      setLoading(false);

      if (res.success) {
        setStep('CODE');
      } else {
        setErrorMessage(res.error || 'Failed to send password reset code.');
      }
    } catch {
      setLoading(false);
      setErrorMessage('Failed to connect to authentication server. Please try again.');
    }
  };

  // Step 2: Validate Reset Code with Backend before advancing to New Password step
  const handleVerifyCode = async () => {
    setErrorMessage(null);
    const cleanCode = code.trim();

    if (!cleanCode || cleanCode.length !== 6) {
      setErrorMessage('Please enter the 6-digit reset code sent to your email.');
      return;
    }

    setLoading(true);
    try {
      const res = await verifyResetCode(cleanCode);
      setLoading(false);

      if (res.success) {
        setStep('NEW_PASSWORD');
      } else {
        setErrorMessage(res.error || 'Invalid or expired password reset code. Please check your email and try again.');
      }
    } catch {
      setLoading(false);
      setErrorMessage('An unexpected error occurred during code verification.');
    }
  };

  // Step 3: Submit New Password & Reset
  const handleResetPassword = async () => {
    setErrorMessage(null);

    if (!newPassword.trim() || newPassword.length < 8) {
      setErrorMessage('New password must be at least 8 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage('New password and retyped password do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await resetPassword(code.trim(), newPassword);
      setLoading(false);

      if (res.success) {
        setResetSuccess(true);
      } else {
        setErrorMessage(res.error || 'Invalid or expired password reset code.');
      }
    } catch {
      setLoading(false);
      setErrorMessage('An unexpected error occurred while updating your password.');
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
                onPress={() => {
                  setErrorMessage(null);
                  if (step === 'CODE') setStep('EMAIL');
                  else router.replace('/login');
                }}
                activeOpacity={0.8}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <ArrowLeft size={18} color={colors.text} />
              </TouchableOpacity>

              <Text style={styles.appName}>Klario</Text>

              <View style={styles.stepChip}>
                <Text style={styles.stepChipText}>{getStepNumber()} of 3</Text>
              </View>
            </View>

            {/* Header Title & Subtitle */}
            <View style={styles.header}>
              {step === 'EMAIL' && (
                <>
                  <Text style={styles.title}>Forgot Password 🔑</Text>
                  <Text style={styles.subtitle}>
                    Enter your registered email address to receive a 6-digit reset code.
                  </Text>
                </>
              )}
              {step === 'CODE' && (
                <>
                  <Text style={styles.title}>Enter Reset Code 📩</Text>
                  <Text style={styles.subtitle}>
                    We sent a 6-digit reset code to <Text style={styles.highlightText}>{email}</Text>.
                  </Text>
                </>
              )}
              {step === 'NEW_PASSWORD' && (
                <>
                  <Text style={styles.title}>New Password 🔒</Text>
                  <Text style={styles.subtitle}>
                    Set your new password below and retype it to confirm.
                  </Text>
                </>
              )}
            </View>

            {/* Step Progress Bar */}
            {!resetSuccess && (
              <View style={styles.progressContainer}>
                <View style={[styles.progressStep, styles.progressActive]}>
                  <Text style={[styles.progressStepText, styles.progressActiveText]}>1</Text>
                </View>
                <View
                  style={[
                    styles.progressLine,
                    (step === 'CODE' || step === 'NEW_PASSWORD') && styles.progressLineActive,
                  ]}
                />
                <View
                  style={[
                    styles.progressStep,
                    (step === 'CODE' || step === 'NEW_PASSWORD') && styles.progressActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.progressStepText,
                      (step === 'CODE' || step === 'NEW_PASSWORD') && styles.progressActiveText,
                    ]}
                  >
                    2
                  </Text>
                </View>
                <View
                  style={[
                    styles.progressLine,
                    step === 'NEW_PASSWORD' && styles.progressLineActive,
                  ]}
                />
                <View
                  style={[
                    styles.progressStep,
                    step === 'NEW_PASSWORD' && styles.progressActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.progressStepText,
                      step === 'NEW_PASSWORD' && styles.progressActiveText,
                    ]}
                  >
                    3
                  </Text>
                </View>
              </View>
            )}

            {/* Form Card or Success Box */}
            {resetSuccess ? (
              <View style={styles.successCard}>
                <CheckCircle2 size={48} color={colors.primary} style={{ marginBottom: 12 }} />
                <Text style={styles.successTitle}>Password Reset Complete! 🎉</Text>
                <Text style={styles.successSubtitle}>
                  Your password has been updated successfully and all active sessions were revoked across devices.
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

                {/* STEP 1: Email Form */}
                {step === 'EMAIL' && (
                  <>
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

                    <TouchableOpacity
                      style={styles.submitBtn}
                      onPress={handleSendCode}
                      disabled={loading}
                      activeOpacity={0.85}
                    >
                      {loading ? (
                        <ActivityIndicator color="#ffffff" />
                      ) : (
                        <>
                          <Text style={styles.submitBtnText}>Send Reset Code</Text>
                          <ArrowRight size={18} color="#ffffff" />
                        </>
                      )}
                    </TouchableOpacity>
                  </>
                )}

                {/* STEP 2: Code Verification Form */}
                {step === 'CODE' && (
                  <>
                    <View style={styles.inputGroup}>
                      <Text style={styles.label}>6-Digit Reset Code</Text>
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
                      <Text style={styles.helperText}>Check your email inbox or backend console logs</Text>
                    </View>

                    <TouchableOpacity
                      style={styles.submitBtn}
                      onPress={handleVerifyCode}
                      disabled={loading}
                      activeOpacity={0.85}
                    >
                      {loading ? (
                        <ActivityIndicator color="#ffffff" />
                      ) : (
                        <>
                          <Text style={styles.submitBtnText}>Continue to New Password</Text>
                          <CheckCircle2 size={18} color="#ffffff" />
                        </>
                      )}
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.resendBtn}
                      onPress={handleSendCode}
                      disabled={loading}
                    >
                      <Text style={styles.resendText}>Didn't get a code? Resend email</Text>
                    </TouchableOpacity>
                  </>
                )}

                {/* STEP 3: Reset Password Form */}
                {step === 'NEW_PASSWORD' && (
                  <>
                    <View style={styles.inputGroup}>
                      <Text style={styles.label}>New Password</Text>
                      <View style={styles.inputWrapper}>
                        <Lock size={18} color={colors.textMuted} style={styles.inputIcon} />
                        <TextInput
                          style={[styles.input, styles.passwordInput]}
                          placeholder="At least 8 characters"
                          placeholderTextColor={colors.textMuted}
                          secureTextEntry={!showPassword}
                          autoCapitalize="none"
                          autoCorrect={false}
                          value={newPassword}
                          onChangeText={(val) => {
                            setNewPassword(val);
                            if (errorMessage) setErrorMessage(null);
                          }}
                        />
                        <TouchableOpacity
                          onPress={() => setShowPassword(!showPassword)}
                          style={styles.eyeBtn}
                          activeOpacity={0.7}
                        >
                          {showPassword ? (
                            <EyeOff size={18} color={colors.textMuted} />
                          ) : (
                            <Eye size={18} color={colors.textMuted} />
                          )}
                        </TouchableOpacity>
                      </View>
                    </View>

                    <View style={styles.inputGroup}>
                      <Text style={styles.label}>Retype New Password</Text>
                      <View style={styles.inputWrapper}>
                        <Lock size={18} color={colors.textMuted} style={styles.inputIcon} />
                        <TextInput
                          style={[styles.input, styles.passwordInput]}
                          placeholder="Retype your new password"
                          placeholderTextColor={colors.textMuted}
                          secureTextEntry={!showPassword}
                          autoCapitalize="none"
                          autoCorrect={false}
                          value={confirmPassword}
                          onChangeText={(val) => {
                            setConfirmPassword(val);
                            if (errorMessage) setErrorMessage(null);
                          }}
                        />
                        <TouchableOpacity
                          onPress={() => setShowPassword(!showPassword)}
                          style={styles.eyeBtn}
                          activeOpacity={0.7}
                        >
                          {showPassword ? (
                            <EyeOff size={18} color={colors.textMuted} />
                          ) : (
                            <Eye size={18} color={colors.textMuted} />
                          )}
                        </TouchableOpacity>
                      </View>
                    </View>

                    <TouchableOpacity
                      style={styles.submitBtn}
                      onPress={handleResetPassword}
                      disabled={loading}
                      activeOpacity={0.85}
                    >
                      {loading ? (
                        <ActivityIndicator color="#ffffff" />
                      ) : (
                        <>
                          <Text style={styles.submitBtnText}>Reset Password</Text>
                          <CheckCircle2 size={18} color="#ffffff" />
                        </>
                      )}
                    </TouchableOpacity>
                  </>
                )}
              </View>
            )}

            {/* Footer Security Note */}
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
    marginBottom: 20,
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
    paddingHorizontal: 8,
  },
  highlightText: {
    fontWeight: '700',
    color: colors.text,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    paddingHorizontal: 40,
  },
  progressStep: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressActive: {
    backgroundColor: colors.primary,
  },
  progressStepText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
  },
  progressActiveText: {
    color: '#ffffff',
  },
  progressLine: {
    flex: 1,
    height: 2,
    backgroundColor: colors.borderLight,
    marginHorizontal: 8,
  },
  progressLineActive: {
    backgroundColor: colors.primary,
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
  passwordInput: {
    fontSize: 15,
    fontWeight: '400',
    letterSpacing: 0.5,
  },
  codeInput: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 4,
  },
  eyeBtn: {
    padding: 6,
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
    marginTop: 4,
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
    marginTop: 14,
  },
  resendText: {
    fontSize: 12,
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
    flexShrink: 1,
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary,
    lineHeight: 16,
  },
});
