import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Calendar, ChevronRight, FileText, Globe } from 'lucide-react-native';
import { KlarioDocument } from '../../lib/types';
import { StatusBadgeMobile } from './StatusBadgeMobile';
import { colors } from '../../theme/colors';

interface DocumentCardProps {
  document: KlarioDocument;
  onPress: () => void;
}

export const DocumentCardMobile: React.FC<DocumentCardProps> = ({
  document,
  onPress,
}) => {
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.headerRow}>
        <StatusBadgeMobile status={document.status} size="sm" />
        <View style={styles.langBadge}>
          <Globe size={10} color={colors.textSecondary} />
          <Text style={styles.langText}>{document.language.toUpperCase()}</Text>
        </View>
      </View>

      <Text style={styles.title} numberOfLines={2}>
        {document.title}
      </Text>

      <Text style={styles.sender} numberOfLines={1}>
        {document.sender}
      </Text>

      <Text style={styles.summary} numberOfLines={2}>
        {document.insights.summary}
      </Text>

      <View style={styles.footerRow}>
        <View style={styles.metaInfo}>
          <FileText size={12} color={colors.textMuted} />
          <Text style={styles.metaText}>{document.pages} {document.pages === 1 ? 'page' : 'pages'}</Text>
          <Text style={styles.bullet}>•</Text>
          <Text style={styles.metaText}>{formatDate(document.receivedAt)}</Text>
        </View>

        {document.deadline && document.status === 'action_required' ? (
          <View style={styles.deadlineBadge}>
            <Calendar size={11} color={colors.status.actionRequired.text} />
            <Text style={styles.deadlineText}>Due {formatDate(document.deadline)}</Text>
          </View>
        ) : (
          <ChevronRight size={16} color={colors.textMuted} />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  langBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: colors.background,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  langText: {
    fontSize: 10,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
    lineHeight: 20,
  },
  sender: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '500',
    marginBottom: 8,
  },
  summary: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
    marginBottom: 12,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  metaInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 11,
    color: colors.textMuted,
  },
  bullet: {
    fontSize: 10,
    color: colors.textMuted,
  },
  deadlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.status.actionRequired.bg,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  deadlineText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.status.actionRequired.text,
  },
});
