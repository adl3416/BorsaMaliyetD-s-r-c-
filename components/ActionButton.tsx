import { BorderRadius, Colors, Spacing, Typography } from '@/theme/colors';
import React from 'react';
import {
    I18nManager,
    StyleSheet,
    Text,
    TouchableOpacity,
} from 'react-native';

interface ActionButtonProps {
  label: string;
  onPress: () => void;
  variant: 'primary' | 'success' | 'danger';
  colorScheme: 'light' | 'dark';
  disabled?: boolean;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  label,
  onPress,
  variant,
  colorScheme,
  disabled = false,
}) => {
  const colors = Colors[colorScheme];
  const isRTL = I18nManager.isRTL;

  const getBackgroundColor = () => {
    if (disabled) return colors.border;
    switch (variant) {
      case 'success':
        return colors.success;
      case 'danger':
        return colors.danger;
      case 'primary':
      default:
        return colors.primary;
    }
  };

  const styles = StyleSheet.create({
    button: {
      backgroundColor: getBackgroundColor(),
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.lg,
      borderRadius: BorderRadius.lg,
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: Spacing.sm,
      opacity: disabled ? 0.6 : 1,
    },
    text: {
      ...Typography.subtitle,
      color: '#FFFFFF',
      fontWeight: '600',
      textAlign: 'center',
    },
  });

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
};
