import { BorderRadius, Colors, Spacing, Typography } from '@/theme/colors';
import React from 'react';
import {
    I18nManager,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

interface InputFieldProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  colorScheme: 'light' | 'dark';
  keyboardType?: 'decimal-pad' | 'number-pad';
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  colorScheme,
  keyboardType = 'decimal-pad',
}) => {
  const colors = Colors[colorScheme];
  const isRTL = I18nManager.isRTL;

  const styles = StyleSheet.create({
    container: {
      marginBottom: Spacing.lg,
    } as const,
    label: {
      fontSize: Typography.label.fontSize,
      fontWeight: Typography.label.fontWeight,
      lineHeight: Typography.label.lineHeight,
      color: colors.textSecondary,
      marginBottom: Spacing.sm,
      textAlign: isRTL ? 'right' : 'left',
    } as const,
    input: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: BorderRadius.lg,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.md,
      fontSize: Typography.body.fontSize,
      color: colors.text,
      backgroundColor: colors.surface,
      textAlign: isRTL ? 'right' : 'left',
    } as const,
  });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
      />
    </View>
  );
};
