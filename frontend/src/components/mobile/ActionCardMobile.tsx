import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Check, Calendar, AlertTriangle } from 'lucide-react-native';
import { ActionItem } from '../../lib/types';
import { colors } from '../../theme/colors';

interface ActionCardProps {
  action: ActionItem;
  onToggle: () => void;
  onPressDocument?: () => void;
}

export const ActionCardMobile: React.FC<ActionCardProps> = ({
  action,
  onToggle,
  onPressDocument,
}) => {
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
  };

  const getPriorityColor = () => {
    switch (action.priority) {
      case 'high':
        return colors.priority.high;
      case 'medium':
        return colors.priority.medium;
      case 'low':
      default:
        return colors.priority.low;
    }
  };

  return (
    <View style={[styles.card, action.completed && styles.cardCompleted]}>
      <TouchableOpacity
        style={[
          styles.checkbox,
          action.completed && styles.checkboxChecked,
        ]}
        onPress={onToggle}
        activeOpacity={0.7}
      >
        {action.completed && <Check size={14} color="#ffffff" strokeWidth={3} />}
      </TouchableOpacity>

      <View style={styles.content}>
        <TouchableOpacity onPress={onPressDocument} activeOpacity={0.7}>
          <Text
            style={[
              styles.title,
              action.completed && styles.titleCompleted,
            ]}
          >
            {action.title}
          </Text>
          <Text style={styles.docTitle} numberOfLines={1}>
            {action.documentTitle}
          </Text>
        </TouchableOpacity>

        <View style={styles.metaRow}>
          <View style={styles.dateContainer}>
            <Calendar size={11} color={colors.textMuted} />
            <Text style={styles.dateText}>Due {formatDate(action.dueDate)}</Text>
          </View>

          <View style={styles.priorityPill}>
            <View
              style={[
                styles.priorityDot,
                { backgroundColor: getPriorityColor() },
              ]}
            />
            <Text style={styles.priorityText}>
              {action.priority.toUpperCase()}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.borderLight,
    gap: 12,
  },
  cardCompleted: {
    backgroundColor: colors.background,
    opacity: 0.7,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.textMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    lineHeight: 18,
    marginBottom: 2,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: colors.textMuted,
  },
  docTitle: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '500',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dateText: {
    fontSize: 11,
    color: colors.textMuted,
  },
  priorityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.background,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  priorityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  priorityText: {
    fontSize: 9,
    fontWeight: '700',
    color: colors.textSecondary,
  },
});
