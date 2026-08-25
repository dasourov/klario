import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, ShieldCheck, Lock, Bell, Moon, User, Database, ChevronRight, LogOut } from 'lucide-react-native';
import { useAuth } from '../src/context/AuthContext';
import { colors } from '../src/theme/colors';

export default function SettingsScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const [onDeviceOcr, setOnDeviceOcr] = useState(true);
  const [autoMasking, setAutoMasking] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const displayName = user?.full_name?.trim() || user?.email?.split('@')[0] || 'Klario User';
  const displayEmail = user?.email || 'user@example.com';

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerBar}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <ArrowLeft size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings & Privacy</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* User Profile Banner */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <User size={24} color="#ffffff" />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{displayName}</Text>
            <Text style={styles.userEmail}>{displayEmail}</Text>
          </View>
        </View>

        {/* Privacy Shield Section */}
        <Text style={styles.sectionHeader}>On-Device Privacy Shield</Text>
        <View style={styles.cardGroup}>
          <View style={styles.settingRow}>
            <View style={styles.settingTextGroup}>
              <View style={styles.settingTitleRow}>
                <ShieldCheck size={16} color={colors.primary} />
                <Text style={styles.settingTitle}>On-Device AI Processing</Text>
              </View>
              <Text style={styles.settingDesc}>
                Perform OCR and translation locally on your phone without sending full PDFs to servers.
              </Text>
            </View>
            <Switch
              value={onDeviceOcr}
              onValueChange={setOnDeviceOcr}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#ffffff"
            />
          </View>

          <View style={[styles.settingRow, styles.borderTop]}>
            <View style={styles.settingTextGroup}>
              <View style={styles.settingTitleRow}>
                <Lock size={16} color={colors.primary} />
                <Text style={styles.settingTitle}>Auto-Mask PII Fields</Text>
              </View>
              <Text style={styles.settingDesc}>
                Automatically mask Tax IDs, IBANs, and Passport numbers in previews.
              </Text>
            </View>
            <Switch
              value={autoMasking}
              onValueChange={setAutoMasking}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#ffffff"
            />
          </View>
        </View>

        {/* Preferences Section */}
        <Text style={styles.sectionHeader}>Preferences & Alerts</Text>
        <View style={styles.cardGroup}>
          <View style={styles.settingRow}>
            <View style={styles.settingTextGroup}>
              <View style={styles.settingTitleRow}>
                <Bell size={16} color={colors.primary} />
                <Text style={styles.settingTitle}>Deadline Push Notifications</Text>
              </View>
              <Text style={styles.settingDesc}>
                Receive reminders 7 days and 2 days before document deadlines.
              </Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#ffffff"
            />
          </View>

          <View style={[styles.settingRow, styles.borderTop]}>
            <View style={styles.settingTextGroup}>
              <View style={styles.settingTitleRow}>
                <Moon size={16} color={colors.primary} />
                <Text style={styles.settingTitle}>Dark Theme</Text>
              </View>
              <Text style={styles.settingDesc}>Use dark background interface.</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#ffffff"
            />
          </View>
        </View>

        {/* Storage & Data Section */}
        <Text style={styles.sectionHeader}>Data & Account</Text>
        <View style={styles.cardGroup}>
          <TouchableOpacity style={styles.actionRow} activeOpacity={0.7}>
            <View style={styles.settingTitleRow}>
              <Database size={16} color={colors.textSecondary} />
              <Text style={styles.actionText}>Export Encrypted Backup</Text>
            </View>
            <ChevronRight size={16} color={colors.textMuted} />
          </TouchableOpacity>
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity
          style={styles.signOutBtn}
          onPress={() => {
            logout();
            router.replace('/login');
          }}
          activeOpacity={0.8}
        >
          <LogOut size={16} color={colors.priority.high} />
          <Text style={styles.signOutText}>Sign Out of Vault</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  headerBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  userEmail: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginLeft: 4,
  },
  cardGroup: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 4,
  },
  borderTop: {
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    paddingTop: 12,
    marginTop: 12,
  },
  settingTextGroup: {
    flex: 1,
  },
  settingTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  settingTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  settingDesc: {
    fontSize: 12,
    color: colors.textMuted,
    lineHeight: 16,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.surface,
    borderRadius: 14,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#fecaca',
    marginTop: 10,
  },
  signOutText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.priority.high,
  },
});
