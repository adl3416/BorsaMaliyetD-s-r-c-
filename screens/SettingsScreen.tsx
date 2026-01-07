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
import { SafeAreaView } from 'react-native-safe-area-context';

export const SettingsScreen: React.FC<{
  onClose: () => void;
  colorScheme: 'light' | 'dark';
  themeMode: 'light' | 'dark' | 'system';
  setThemeMode: (mode: 'light' | 'dark' | 'system') => void;
  languageCode: LanguageCode;
  setLanguageCode: (code: LanguageCode) => void;
}> = ({ onClose, colorScheme, themeMode, setThemeMode, languageCode, setLanguageCode }) => {
  const [textDirection, setTextDirection] = useState<'ltr' | 'rtl'>(() => getTextDirection(languageCode || 'en'));
  const [expandedTheme, setExpandedTheme] = useState(false);
  const [expandedLanguage, setExpandedLanguage] = useState(false);

  const colors = Colors[colorScheme];

  useEffect(() => {
    setTextDirection(getTextDirection(languageCode));
  }, [languageCode]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    } as const,
    scrollContent: {
      padding: Spacing.lg,
    } as const,
    header: {
      marginBottom: Spacing.xl,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    } as const,
    title: {
      fontSize: Typography.title.fontSize,
      fontWeight: Typography.title.fontWeight,
      lineHeight: Typography.title.lineHeight,
      color: colors.text,
    } as const,
    closeButton: {
      padding: Spacing.sm,
    } as const,
    closeButtonText: {
      fontSize: 24,
      color: colors.text,
    } as const,
    section: {
      marginBottom: Spacing.xl,
    } as const,
    sectionTitle: {
      fontSize: Typography.subtitle.fontSize,
      fontWeight: Typography.subtitle.fontWeight,
      lineHeight: Typography.subtitle.lineHeight,
      color: colors.textSecondary,
      marginBottom: Spacing.md,
      textAlign: textDirection === 'rtl' ? 'right' : 'left',
    } as const,
    accordionHeader: {
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.md,
      backgroundColor: colors.surface,
      borderRadius: BorderRadius.lg,
      borderWidth: 1,
      borderColor: colors.border,
      marginBottom: Spacing.md,
    } as const,
    settingRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.md,
      backgroundColor: colors.surface,
      borderRadius: BorderRadius.lg,
      marginBottom: Spacing.sm,
      borderWidth: 1,
      borderColor: colors.border,
    } as const,
    settingLabel: {
      fontSize: Typography.body.fontSize,
      fontWeight: Typography.body.fontWeight,
      lineHeight: Typography.body.lineHeight,
      color: colors.text,
      textAlign: textDirection === 'rtl' ? 'right' : 'left',
    } as const,
    themeOption: {
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.md,
      backgroundColor: colors.surface,
      borderRadius: BorderRadius.lg,
      marginBottom: Spacing.sm,
      borderWidth: 2,
      borderColor: colors.border,
    } as const,
    themeOptionActive: {
      borderColor: colors.primary,
      backgroundColor: colors.surface,
    } as const,
    themeOptionText: {
      fontSize: Typography.body.fontSize,
      fontWeight: Typography.body.fontWeight,
      lineHeight: Typography.body.lineHeight,
      color: colors.text,
      textAlign: textDirection === 'rtl' ? 'right' : 'left',
    } as const,
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>⚙️ {t(languageCode, 'settings.title', 'Settings')}</Text>
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>×</Text>
          </TouchableOpacity>
        </View>

        {/* Theme Settings */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.accordionHeader}
            onPress={() => setExpandedTheme(!expandedTheme)}
          >
            <Text style={styles.sectionTitle}>
              {expandedTheme ? '▼' : '▶'} {t(languageCode, 'settings.theme', 'Theme')}
            </Text>
          </TouchableOpacity>

          {expandedTheme && (
            <View>
              <TouchableOpacity
                style={[
                  styles.themeOption,
                  themeMode === 'light' && styles.themeOptionActive,
                ]}
                onPress={() => setThemeMode('light')}
              >
                <Text style={styles.themeOptionText}>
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
                <Text style={styles.themeOptionText}>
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
                <Text style={styles.themeOptionText}>
                  🔄 {t(languageCode, 'settings.systemMode', 'System Default')}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Language Settings */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.accordionHeader}
            onPress={() => setExpandedLanguage(!expandedLanguage)}
          >
            <Text style={styles.sectionTitle}>
              {expandedLanguage ? '▼' : '▶'} {t(languageCode, 'settings.language', 'Language')}
            </Text>
          </TouchableOpacity>

          {expandedLanguage && (
            <View>
              {(['tr', 'en', 'de', 'pt', 'ar'] as LanguageCode[]).map((lang) => (
                <TouchableOpacity
                  key={lang}
                  style={[
                    styles.themeOption,
                    languageCode === lang && styles.themeOptionActive,
                  ]}
                  onPress={() => setLanguageCode(lang)}
                >
                  <Text style={styles.themeOptionText}>
                    {lang === 'tr' && '🇹🇷 Türkçe'}
                    {lang === 'en' && '🇬🇧 English'}
                    {lang === 'de' && '🇩🇪 Deutsch'}
                    {lang === 'pt' && '🇵🇹 Português'}
                    {lang === 'ar' && '🇸🇦 العربية'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {t(languageCode, 'settings.info', 'Information')}
          </Text>
          <View style={styles.settingRow}>
            <Text style={styles.settingLabel}>
              🎨 {t(languageCode, 'settings.currentTheme', 'Current Theme')}
            </Text>
            <Text style={styles.settingLabel}>
              {colorScheme === 'dark' ? '🌙 Dark' : '☀️ Light'}
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
