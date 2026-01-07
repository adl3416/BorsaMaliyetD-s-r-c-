import { BorderRadius, Colors, Spacing, Typography } from '@/theme/colors';
import React from 'react';
import {
    I18nManager,
    StyleSheet,
    Text,
    View,
} from 'react-native';

interface ResultCardProps {
  title: string;
  requiredQuantity: number;
  interpretation: string;
  colorScheme: 'light' | 'dark';
  hasError?: boolean;
  errorMessage?: string;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  title,
  requiredQuantity,
  interpretation,
  colorScheme,
  hasError = false,
  errorMessage,
}) => {
  const colors = Colors[colorScheme];
  const isRTL = I18nManager.isRTL;

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      borderRadius: BorderRadius.lg,
      padding: Spacing.lg,
      marginVertical: Spacing.lg,
      borderWidth: 1,
      borderColor: colors.border,
    } as const,
    title: {
      fontSize: Typography.subtitle.fontSize,
      fontWeight: Typography.subtitle.fontWeight,
      lineHeight: Typography.subtitle.lineHeight,
      color: colors.textSecondary,
      marginBottom: Spacing.md,
      textAlign: isRTL ? 'right' : 'left',
    } as const,
    resultValue: {
      fontSize: Typography.resultValue.fontSize,
      fontWeight: Typography.resultValue.fontWeight,
      lineHeight: Typography.resultValue.lineHeight,
      color: requiredQuantity >= 0 ? colors.success : colors.danger,
      marginBottom: Spacing.md,
      textAlign: 'center',
    } as const,
    interpretation: {
      fontSize: Typography.body.fontSize,
      fontWeight: Typography.body.fontWeight,
      lineHeight: 20,
      color: colors.text,
      textAlign: isRTL ? 'right' : 'left',
    } as const,
    errorText: {
      fontSize: Typography.body.fontSize,
      fontWeight: Typography.body.fontWeight,
      lineHeight: Typography.body.lineHeight,
      color: colors.danger,
      textAlign: isRTL ? 'right' : 'left',
    } as const,
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {!hasError && (
        <>
          <Text style={styles.resultValue}>
            {requiredQuantity.toFixed(2)}
          </Text>
          <Text style={styles.interpretation}>{interpretation}</Text>
        </>
      )}
      {hasError && <Text style={styles.errorText}>{errorMessage}</Text>}
    </View>
  );
};
