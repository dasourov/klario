import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight } from 'lucide-react-native';
import { actionsData } from '../src/services/mobileData';
import { colors } from '../src/theme/colors';

export default function CalendarScreen() {
  const router = useRouter();

  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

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
        <Text style={styles.headerTitle}>Deadline Calendar</Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Month Selector */}
        <View style={styles.monthHeader}>
          <TouchableOpacity style={styles.monthNavBtn}>
            <ChevronLeft size={18} color={colors.text} />
          </TouchableOpacity>
          <Text style={styles.monthTitle}>August 2026</Text>
          <TouchableOpacity style={styles.monthNavBtn}>
            <ChevronRight size={18} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Days Grid */}
        <View style={styles.calendarGrid}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => (
            <Text key={idx} style={styles.weekdayLabel}>{day}</Text>
          ))}

          {daysInMonth.map((day) => {
            const isToday = day === 12;
            const hasHighPriority = day === 25;
            const hasMediumPriority = day === 31;

            return (
              <TouchableOpacity
                key={day}
                style={[
                  styles.dayCell,
                  isToday && styles.todayCell,
                ]}
                activeOpacity={0.7}
              >
                <Text style={[styles.dayText, isToday && styles.todayText]}>
                  {day}
                </Text>
                {hasHighPriority && <View style={styles.dotHigh} />}
                {hasMediumPriority && <View style={styles.dotMedium} />}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Calendar Deadlines List */}
        <Text style={styles.sectionTitle}>August Deadlines</Text>

        {actionsData.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.eventCard}
            onPress={() => router.push(`/document/${item.documentId}`)}
            activeOpacity={0.7}
          >
            <View style={styles.dateBadge}>
              <Text style={styles.dateNum}>
                {new Date(item.dueDate).getDate()}
              </Text>
              <Text style={styles.dateMonth}>AUG</Text>
            </View>

            <View style={styles.eventInfo}>
              <Text style={styles.eventTitle}>{item.title}</Text>
              <Text style={styles.eventDoc}>{item.documentTitle}</Text>
            </View>

            <View
              style={[
                styles.priorityDot,
                { backgroundColor: item.priority === 'high' ? colors.priority.high : colors.priority.medium },
              ]}
            />
          </TouchableOpacity>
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
  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  monthNavBtn: {
    padding: 6,
  },
  monthTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  weekdayLabel: {
    width: '14.28%',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
    marginBottom: 8,
  },
  dayCell: {
    width: '14.28%',
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  todayCell: {
    backgroundColor: colors.primary,
    borderRadius: 20,
  },
  dayText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text,
  },
  todayText: {
    color: '#ffffff',
  },
  dotHigh: {
    position: 'absolute',
    bottom: 4,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.priority.high,
  },
  dotMedium: {
    position: 'absolute',
    bottom: 4,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.priority.medium,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 12,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.borderLight,
    gap: 12,
  },
  dateBadge: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateNum: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  dateMonth: {
    fontSize: 9,
    fontWeight: '700',
    color: colors.primary,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  eventDoc: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
