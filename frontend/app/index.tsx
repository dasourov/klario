import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { FileText, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react-native';
import { useAuth } from '../src/context/AuthContext';
import { colors } from '../src/theme/colors';

export default function SplashScreen() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const handleNext = () => {
    if (isAuthenticated) {
      router.replace('/(tabs)');
    } else {
      router.push('/login');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

      <View style={styles.innerWrapper}>
        {/* Top Shield Tag */}
        <View style={styles.topTag}>
          <ShieldCheck size={14} color="rgba(255, 255, 255, 0.9)" />
          <Text style={styles.topTagText}>ON-DEVICE PRIVACY SHIELD</Text>
        </View>

        {/* Center Logo & Branding */}
        <View style={styles.centerContainer}>
          <View style={styles.logoBadge}>
            <FileText size={48} color={colors.primary} strokeWidth={2.2} />
          </View>

          <Text style={styles.appName}>Klario</Text>
          <Text style={styles.appTagline}>Your Document Navigator</Text>

          <View style={styles.featurePill}>
            <Sparkles size={12} color="#ffffff" />
            <Text style={styles.featurePillText}>AI Notice Translation & Deadline Tracking</Text>
          </View>
        </View>

        {/* Bottom Action Area */}
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={styles.startButton}
            onPress={handleNext}
            activeOpacity={0.85}
          >
            <Text style={styles.startButtonText}>
              {isAuthenticated ? 'Enter Your Vault' : 'Get Started'}
            </Text>
            <ArrowRight size={18} color={colors.primary} strokeWidth={2.5} />
          </TouchableOpacity>

          <Text style={styles.footerNote}>
            End-to-End Encrypted • Official German Notice AI Copilot
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 36,
    paddingHorizontal: 40,
  },
  innerWrapper: {
    width: '100%',
    maxWidth: 380,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 10,
  },
  topTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ffffff',
    letterSpacing: 0.8,
  },
  centerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  logoBadge: {
    width: 96,
    height: 96,
    borderRadius: 24,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  appName: {
    fontSize: 42,
    fontWeight: '800',
    color: '#ffffff',
    letterSpacing: -1,
    marginBottom: 6,
  },
  appTagline: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 20,
    textAlign: 'center',
  },
  featurePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0, 0, 0, 0.15)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  featurePillText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
    textAlign: 'center',
  },
  bottomContainer: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  startButton: {
    width: '100%',
    height: 54,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  startButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.primary,
  },
  footerNote: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.75)',
    textAlign: 'center',
  },
});
