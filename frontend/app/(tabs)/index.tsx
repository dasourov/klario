import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  Search,
  Camera,
  Calendar,
  Sparkles,
  FolderOpen,
  AlertCircle,
  ArrowRight,
  TrendingUp,
  ShieldAlert,
} from 'lucide-react-native';
import { AppHeaderMobile } from '../../src/components/mobile/AppHeaderMobile';
import { DocumentCardMobile } from '../../src/components/mobile/DocumentCardMobile';
import { ActionCardMobile } from '../../src/components/mobile/ActionCardMobile';
import { documentsData, actionsData, categoriesData } from '../../src/services/mobileData';
import { ActionItem } from '../../src/lib/types';
import { useAuth } from '../../src/context/AuthContext';
import { colors } from '../../src/theme/colors';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [actions, setActions] = useState<ActionItem[]>(actionsData);

  const getFirstName = (): string => {
    if (user?.full_name?.trim()) {
      return user.full_name.trim().split(' ')[0];
    }
    if (user?.email?.trim()) {
      const username = user.email.split('@')[0];
      return username.charAt(0).toUpperCase() + username.slice(1);
    }
    return 'Student';
  };

  const getFormattedDate = (): string => {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    };
    return now.toLocaleDateString('en-US', options);
  };

  const getGreetingPrefix = (): string => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'Guten Morgen';
    if (hour >= 12 && hour < 18) return 'Guten Tag';
    return 'Guten Abend';
  };

  const toggleAction = (id: string) => {
    setActions((prev) =>
      prev.map((act) =>
        act.id === id ? { ...act, completed: !act.completed } : act
      )
    );
  };

  const pendingActions = actions.filter((a) => !a.completed);
  const urgentAction = pendingActions.find((a) => a.priority === 'high');

  const filteredDocs = searchQuery
    ? documentsData.filter(
        (doc) =>
          doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doc.sender.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : documentsData;

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppHeaderMobile
        onNotificationPress={() => router.push('/actions')}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Banner */}
        <View style={styles.heroCard}>
          <View style={styles.heroTextContainer}>
            <Text style={styles.heroDate}>{getFormattedDate()}</Text>
            <Text style={styles.heroTitle}>{`${getGreetingPrefix()}, ${getFirstName()} 👋`}</Text>
            <Text style={styles.heroSubtitle}>
              You have <Text style={styles.heroHighlight}>{pendingActions.length} pending actions</Text> across your documents.
            </Text>
          </View>

          {/* Quick Stats Grid */}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{documentsData.length}</Text>
              <Text style={styles.statLabel}>Documents</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={[styles.statNumber, { color: colors.primary }]}>
                {pendingActions.length}
              </Text>
              <Text style={styles.statLabel}>Urgent Tasks</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBox}>
              <Text style={[styles.statNumber, { color: colors.status.completed.text }]}>
                {actions.filter(a => a.completed).length}
              </Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Search size={18} color={colors.textMuted} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search documents, senders, terms..."
            placeholderTextColor={colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Quick Action Grid */}
        <View style={styles.quickGrid}>
          <TouchableOpacity
            style={styles.quickCardPrimary}
            onPress={() => router.push('/(tabs)/scan')}
            activeOpacity={0.8}
          >
            <View style={styles.quickIconBgPrimary}>
              <Camera size={20} color="#ffffff" />
            </View>
            <Text style={styles.quickTitlePrimary}>Scan Document</Text>
            <Text style={styles.quickSubPrimary}>AI Instant Analysis</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickCard}
            onPress={() => router.push('/(tabs)/assistant')}
            activeOpacity={0.8}
          >
            <View style={styles.quickIconBg}>
              <Sparkles size={20} color={colors.primary} />
            </View>
            <Text style={styles.quickTitle}>Ask AI Assistant</Text>
            <Text style={styles.quickSub}>Translate & Summarize</Text>
          </TouchableOpacity>
        </View>

        {/* Urgent Action Alert */}
        {urgentAction && (
          <View style={styles.urgentAlert}>
            <View style={styles.urgentHeader}>
              <AlertCircle size={18} color={colors.priority.high} />
              <Text style={styles.urgentTitle}>High Priority Deadline</Text>
            </View>
            <Text style={styles.urgentDesc}>{urgentAction.title}</Text>
            <TouchableOpacity
              style={styles.urgentButton}
              onPress={() => router.push(`/document/${urgentAction.documentId}`)}
              activeOpacity={0.8}
            >
              <Text style={styles.urgentButtonText}>View Document & Action</Text>
              <ArrowRight size={14} color="#ffffff" />
            </TouchableOpacity>
          </View>
        )}

        {/* Action Items List Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Action Items & Deadlines</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/actions')}>
            <Text style={styles.seeAllText}>See All ({actions.length})</Text>
          </TouchableOpacity>
        </View>

        {actions.slice(0, 3).map((action) => (
          <ActionCardMobile
            key={action.id}
            action={action}
            onToggle={() => toggleAction(action.id)}
            onPressDocument={() => router.push(`/document/${action.documentId}`)}
          />
        ))}

        {/* Categories Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Document Categories</Text>
          <TouchableOpacity onPress={() => router.push('/categories')}>
            <Text style={styles.seeAllText}>View All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScroll}
        >
          {categoriesData.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={styles.categoryChip}
              onPress={() => router.push(`/(tabs)/documents?category=${cat.id}`)}
              activeOpacity={0.7}
            >
              <FolderOpen size={16} color={colors.primary} />
              <Text style={styles.categoryChipText}>{cat.label}</Text>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryBadgeText}>{cat.count}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Recent Documents Feed */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Documents</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/documents')}>
            <Text style={styles.seeAllText}>Directory</Text>
          </TouchableOpacity>
        </View>

        {filteredDocs.map((doc) => (
          <DocumentCardMobile
            key={doc.id}
            document={doc}
            onPress={() => router.push(`/document/${doc.id}`)}
          />
        ))}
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
    padding: 16,
    paddingBottom: 32,
  },
  heroCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  heroTextContainer: {
    marginBottom: 16,
  },
  heroDate: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  heroHighlight: {
    fontWeight: '700',
    color: colors.text,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingVertical: 12,
  },
  statBox: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    color: colors.textMuted,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: colors.border,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 46,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
  },
  quickGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  quickCardPrimary: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: 14,
    padding: 14,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  quickIconBgPrimary: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  quickTitlePrimary: {
    fontSize: 15,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 2,
  },
  quickSubPrimary: {
    fontSize: 11,
    color: 'rgba(255, 255, 255, 0.85)',
  },
  quickCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  quickIconBg: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  quickTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  quickSub: {
    fontSize: 11,
    color: colors.textMuted,
  },
  urgentAlert: {
    backgroundColor: colors.status.actionRequired.bg,
    borderRadius: 14,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.status.actionRequired.border,
  },
  urgentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  urgentTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.priority.high,
    textTransform: 'uppercase',
  },
  urgentDesc: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
    lineHeight: 18,
  },
  urgentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.primary,
    paddingVertical: 10,
    borderRadius: 8,
  },
  urgentButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#ffffff',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
  categoriesScroll: {
    marginBottom: 20,
    marginHorizontal: -4,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  categoryChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  categoryBadge: {
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  categoryBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
  },
});
