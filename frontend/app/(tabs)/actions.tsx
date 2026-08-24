import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { CheckSquare, Calendar, AlertCircle } from 'lucide-react-native';
import { AppHeaderMobile } from '../../src/components/mobile/AppHeaderMobile';
import { ActionCardMobile } from '../../src/components/mobile/ActionCardMobile';
import { actionsData } from '../../src/services/mobileData';
import { ActionItem } from '../../src/lib/types';
import { colors } from '../../src/theme/colors';

export default function ActionsScreen() {
  const router = useRouter();
  const [actions, setActions] = useState<ActionItem[]>(actionsData);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const toggleAction = (id: string) => {
    setActions((prev) =>
      prev.map((act) =>
        act.id === id ? { ...act, completed: !act.completed } : act
      )
    );
  };

  const filteredActions = actions.filter((act) => {
    if (filter === 'pending') return !act.completed;
    if (filter === 'completed') return act.completed;
    return true;
  });

  const pendingCount = actions.filter((a) => !a.completed).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <AppHeaderMobile title="Actions & Deadlines" subtitle="Task Manager" />

      <View style={styles.container}>
        {/* Top Summary Banner */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <View>
              <Text style={styles.summaryTitle}>Document Tasks</Text>
              <Text style={styles.summarySub}>
                {pendingCount} action items requiring your attention
              </Text>
            </View>
            <View style={styles.badgeCount}>
              <Text style={styles.badgeCountText}>{pendingCount}</Text>
            </View>
          </View>
        </View>

        {/* Filter Pills */}
        <View style={styles.filterRow}>
          <TouchableOpacity
            style={[styles.filterPill, filter === 'all' && styles.filterPillActive]}
            onPress={() => setFilter('all')}
          >
            <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>
              All ({actions.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterPill, filter === 'pending' && styles.filterPillActive]}
            onPress={() => setFilter('pending')}
          >
            <Text style={[styles.filterText, filter === 'pending' && styles.filterTextActive]}>
              Pending ({pendingCount})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterPill, filter === 'completed' && styles.filterPillActive]}
            onPress={() => setFilter('completed')}
          >
            <Text style={[styles.filterText, filter === 'completed' && styles.filterTextActive]}>
              Completed ({actions.length - pendingCount})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Action Item Feed */}
        <FlatList
          data={filteredActions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ActionCardMobile
              action={item}
              onToggle={() => toggleAction(item.id)}
              onPressDocument={() => router.push(`/document/${item.documentId}`)}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <CheckSquare size={40} color={colors.textMuted} />
              <Text style={styles.emptyTitle}>No Action Items</Text>
              <Text style={styles.emptySub}>All tasks in this view are completed!</Text>
            </View>
          }
        />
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
  },
  summaryCard: {
    backgroundColor: colors.surface,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 2,
  },
  summarySub: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  badgeCount: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeCountText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  filterPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  filterTextActive: {
    color: '#ffffff',
  },
  listContent: {
    padding: 16,
    paddingTop: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginTop: 12,
    marginBottom: 4,
  },
  emptySub: {
    fontSize: 13,
    color: colors.textMuted,
  },
});
