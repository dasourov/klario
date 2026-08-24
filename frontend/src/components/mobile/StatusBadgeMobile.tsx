import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AlertCircle, Clock, CheckCircle2, Info } from 'lucide-react-native';
import { DocumentStatus } from '../../lib/types';
import { colors } from '../../theme/colors';

interface StatusBadgeProps {
  status: DocumentStatus;
  size?: 'sm' | 'md';
}

export const StatusBadgeMobile: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
}) => {
  const getDetails = () => {
    switch (status) {
      case 'action_required':
        return {
          label: 'Action Required',
          icon: AlertCircle,
          theme: colors.status.actionRequired,
        };
      case 'waiting':
        return {
          label: 'Pending Response',
          icon: Clock,
          theme: colors.status.waiting,
        };
      case 'completed':
        return {
          label: 'Completed',
          icon: CheckCircle2,
          theme: colors.status.completed,
        };
      case 'informational':
      default:
        return {
          label: 'Informational',
          icon: Info,
          theme: colors.status.informational,
        };
    }
  };

  const details = getDetails();
  const IconComponent = details.icon;
  const iconSize = size === 'sm' ? 12 : 14;

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: details.theme.bg,
          borderColor: details.theme.border,
        },
        size === 'sm' && styles.badgeSm,
      ]}
    >
      <IconComponent size={iconSize} color={details.theme.text} />
      <Text
        style={[
          styles.text,
          { color: details.theme.text },
          size === 'sm' && styles.textSm,
        ]}
      >
        {details.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  badgeSm: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
  textSm: {
    fontSize: 10,
  },
});
