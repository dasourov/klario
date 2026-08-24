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
  Alert,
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
} from 'lucide-react-native';
import { colors } from '../src/theme/colors';

type Step = 'EMAIL' | 'CODE' | 'NEW_PASSWORD';

export default function ForgotPasswordScreen() {
  const router = useRouter();

  const [step, setStep] = useState<Step>('EMAIL');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Step 1: Send Verification Code to Registered Email
  const handleSendCode = () => {
    if (!email.trim() || !email.includes('@')) {
      Alert.alert('Invalid Email', 'Please enter a valid registered email address.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('CODE');
      Alert.alert(
        'Code Sent 📩',
        `A 6-digit verification code has been sent to ${email}.\n\n(Demo Code: 123456)`
      );
    }, 1000);
  };

  // Step 2: Verify 6-digit Code
  const handleVerifyCode = () => {
    if (!code.trim() || code.trim().length < 4) {
      Alert.alert('Invalid Code', 'Please enter the verification code sent to your email.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Accept demo code "123456" or any 6 digit code for demo testing
      if (code.trim() === '123456' || code.trim().length === 6) {
        setStep('NEW_PASSWORD');
      } else {
        Alert.alert('Verification Failed', 'Incorrect code. Please check your email or try 123456.');
      }
    }, 1000);
  };

  // Step 3: Reset & Change Password
  const handleResetPassword = () => {
    if (!newPassword.trim() || newPassword.length < 8) {
      Alert.alert('Weak Password', 'New password must be at least 8 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert('Password Mismatch', 'New password and retyped password do not match.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert(
        'Password Reset Successful 🎉',
        'Your password has been successfully updated. You can now sign in with your new password.',
        [
          {
            text: 'Sign In Now',
            onPress: () => router.replace('/login'),
          },
        ]
      );
    }, 1200);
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
            {/* Top Bar / Back to Sign In */}
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => {
                if (step === 'CODE') setStep('EMAIL');
                else if (step === 'NEW_PASSWORD') setStep('CODE');
                else router.push('/login');
              }}
              activeOpacity={0.8}
            >
              <ArrowLeft size={20} color={colors.text} />
              <Text style={styles.backBtnText}>
                {step === 'EMAIL' ? 'Back to Sign In' : 'Back'}
              </Text>
            </TouchableOpacity>

            {/* Header Branding */}
            <View style={styles.header}>
              <Text style={styles.appName}>Klario</Text>
              {step === 'EMAIL' && (
                <>
                  <Text style={styles.title}>Forgot Password 🔑</Text>
                  <Text style={styles.subtitle}>
                    Enter your registered email address to receive a 6-digit verification code.
                  </Text>
                </>
              )}
              {step === 'CODE' && (
                <>
                  <Text style={styles.title}>Enter Code 📩</Text>
                  <Text style={styles.subtitle}>
                    We sent a 6-digit code to <Text style={styles.highlightText}>{email}</Text>.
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

            {/* Step Progress Indicator */}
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

            {/* Form Box */}
            <View style={styles.formCard}>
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
                        onChangeText={setEmail}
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
                        <Text style={styles.submitBtnText}>Send Verification Code</Text>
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
                    <Text style={styles.label}>6-Digit Verification Code</Text>
                    <View style={styles.inputWrapper}>
                      <KeyRound size={18} color={colors.textMuted} style={styles.inputIcon} />
                      <TextInput
                        style={styles.input}
                        placeholder="123456"
                        placeholderTextColor={colors.textMuted}
                        keyboardType="number-pad"
                        maxLength={6}
                        value={code}
                        onChangeText={setCode}
                      />
                    </View>
                    <Text style={styles.helperText}>Demo code for testing: 123456</Text>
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
                        <Text style={styles.submitBtnText}>Verify Code</Text>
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
                        style={styles.input}
                        placeholder="At least 8 characters"
                        placeholderTextColor={colors.textMuted}
                        secureTextEntry={!showPassword}
                        value={newPassword}
                        onChangeText={setNewPassword}
                      />
                      <TouchableOpacity
                        onPress={() => setShowPassword(!showPassword)}
                        style={styles.eyeBtn}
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
                        style={styles.input}
                        placeholder="Retype your new password"
                        placeholderTextColor={colors.textMuted}
                        secureTextEntry={!showPassword}
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                      />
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

            {/* Footer Security Note */}
            <View style={styles.securityNote}>
              <ShieldCheck size={16} color={colors.primary} style={styles.securityIcon} />
              <Text style={styles.securityText}>
                Protected by On-Device Privacy Shield & End-to-End Encryption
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
    paddingHorizontal: 28,
    paddingVertical: 32,
  },
  innerWrapper: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    marginBottom: 16,
    alignSelf: 'flex-start',
  },
  backBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  appName: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 6,
  },
  title: {
    fontSize: 24,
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
    color: colors.text,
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
