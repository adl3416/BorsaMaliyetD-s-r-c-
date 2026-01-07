import {
    getTextDirection,
    LanguageCode,
    t
} from '@/localization/i18n';
import { BorderRadius, Colors, Spacing, Typography } from '@/theme/colors';
import React, { useEffect, useState } from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export const SettingsPanel: React.FC<{
  colorScheme: 'light' | 'dark';
  themeMode: 'light' | 'dark' | 'system';
  setThemeMode: (mode: 'light' | 'dark' | 'system') => void;
  languageCode: LanguageCode;
  setLanguageCode: (code: LanguageCode) => void;
}> = ({ colorScheme, themeMode, setThemeMode, languageCode, setLanguageCode }) => {
  const [textDirection, setTextDirection] = useState<'ltr' | 'rtl'>(() => getTextDirection(languageCode || 'en'));

  const colors = Colors[colorScheme];

  useEffect(() => {
    setTextDirection(getTextDirection(languageCode || 'en'));
  }, [languageCode]);

  const styles = StyleSheet.create({
    container: {
      backgroundColor: colors.surface,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      paddingHorizontal: Spacing.lg,
      paddingTop: Spacing.lg,
      paddingBottom: Spacing.xl,
      marginBottom: Spacing.lg,
    } as const,
    sectionTitle: {
      fontSize: Typography.subtitle.fontSize,
      fontWeight: Typography.subtitle.fontWeight,
      lineHeight: Typography.subtitle.lineHeight,
      color: colors.textSecondary,
      marginBottom: Spacing.md,
      marginTop: Spacing.md,
      textAlign: textDirection === 'rtl' ? 'right' : 'left',
    } as const,
    themeOption: {
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.md,
      backgroundColor: colors.background,
      borderRadius: BorderRadius.lg,
      marginBottom: Spacing.sm,
      borderWidth: 2,
      borderColor: colors.border,
    } as const,
    themeOptionActive: {
      borderColor: colors.primary,
      backgroundColor: colors.primary,
    } as const,
    themeOptionText: {
      fontSize: Typography.body.fontSize,
      fontWeight: Typography.body.fontWeight,
      lineHeight: Typography.body.lineHeight,
      color: colors.text,
      textAlign: textDirection === 'rtl' ? 'right' : 'left',
    } as const,
    themeOptionTextActive: {
      color: '#FFFFFF',
      fontWeight: '600' as const,
    } as const,
    languageGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: Spacing.sm,
    } as const,
    languageButton: {
      flex: 1,
      minWidth: '48%',
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.md,
      backgroundColor: colors.background,
      borderRadius: BorderRadius.lg,
      borderWidth: 2,
      borderColor: colors.border,
    } as const,
    languageButtonActive: {
      borderColor: colors.primary,
      backgroundColor: colors.primary,
    } as const,
    languageText: {
      fontSize: Typography.body.fontSize,
      fontWeight: Typography.body.fontWeight,
      lineHeight: Typography.body.lineHeight,
      color: colors.text,
      textAlign: 'center',
    } as const,
    languageTextActive: {
      color: '#FFFFFF',
      fontWeight: '600' as const,
    } as const,
  });

  return (
    <View style={styles.container}>
      {/* Theme Settings */}
      <View>
        <Text style={styles.sectionTitle}>
          {t(languageCode, 'settings.theme', 'Theme')}
        </Text>

        <TouchableOpacity
          style={[
            styles.themeOption,
            themeMode === 'light' && styles.themeOptionActive,
          ]}
          onPress={() => setThemeMode('light')}
        >
          <Text style={[
            styles.themeOptionText,
            themeMode === 'light' && styles.themeOptionTextActive,
          ]}>
            ☀️ {t(languageCode, 'settings.lightMode', 'Light Mode')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.themeOption,
            themeMode === 'dark' && styles.themeOptionActive,
          ]}
          onPress={() => setThemeMode('dark')}
        >
          <Text style={[
            styles.themeOptionText,
            themeMode === 'dark' && styles.themeOptionTextActive,
          ]}>
            🌙 {t(languageCode, 'settings.darkMode', 'Dark Mode')}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.themeOption,
            themeMode === 'system' && styles.themeOptionActive,
          ]}
          onPress={() => setThemeMode('system')}
        >
          <Text style={[
            styles.themeOptionText,
            themeMode === 'system' && styles.themeOptionTextActive,
          ]}>
            🔄 {t(languageCode, 'settings.systemMode', 'System Default')}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Language Settings */}
      <View>
        <Text style={styles.sectionTitle}>
          {t(languageCode, 'settings.language', 'Language')}
        </Text>

        <View style={styles.languageGrid}>
          {(['tr', 'en', 'de', 'pt', 'ar'] as LanguageCode[]).map((lang) => (
            <TouchableOpacity
              key={lang}
              style={[
                styles.languageButton,
                languageCode === lang && styles.languageButtonActive,
              ]}
              onPress={() => setLanguageCode(lang)}
            >
              <Text style={[
                styles.languageText,
                languageCode === lang && styles.languageTextActive,
              ]}>
                {lang === 'tr' && '🇹🇷 TR'}
                {lang === 'en' && '🇬🇧 EN'}
                {lang === 'de' && '🇩🇪 DE'}
                {lang === 'pt' && '🇵🇹 PT'}
                {lang === 'ar' && '🇸🇦 AR'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};
