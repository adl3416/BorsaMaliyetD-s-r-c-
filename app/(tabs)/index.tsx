import { ActionButton } from '@/components/ActionButton';
import { InputField } from '@/components/InputField';
import { ResultCard } from '@/components/ResultCard';
import {
    getAppName,
    getDeviceLanguage,
    getTextDirection,
    LanguageCode,
    t,
} from '@/localization/i18n';
import { SettingsScreen } from '@/screens/SettingsScreen';
import { SplashScreen } from '@/screens/SplashScreen';
import { Colors, Spacing, Typography } from '@/theme/colors';
import {
    calculateRequiredQuantity,
    CalculatorInput,
    getResultInterpretation,
} from '@/utils/calculate';
import React, { useEffect, useState } from 'react';
import {
    I18nManager,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    useColorScheme,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CalculatorScreen() {
  const colorScheme = useColorScheme() || 'light';
  const colors = Colors[colorScheme];

  const [showSplash, setShowSplash] = useState(true);
  const [languageCode, setLanguageCode] = useState<LanguageCode>(() => getDeviceLanguage());
  const [textDirection, setTextDirection] = useState<'ltr' | 'rtl'>(() => getTextDirection(getDeviceLanguage()));
  const [showSettings, setShowSettings] = useState(false);
  const [themeMode, setThemeMode] = useState<'light' | 'dark' | 'system'>('system');

  const [itemName, setItemName] = useState('');
  const [currentQuantity, setCurrentQuantity] = useState('');
  const [currentPrice, setCurrentPrice] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [targetPrice, setTargetPrice] = useState('');

  const [result, setResult] = useState<number | null>(null);
  const [resultInterpretation, setResultInterpretation] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Initialize language and direction
  useEffect(() => {
    const deviceLanguage = getDeviceLanguage();
    setLanguageCode(deviceLanguage);
    setTextDirection(getTextDirection(deviceLanguage));
    I18nManager.allowRTL(true);
  }, []);

  // Update text direction when language changes
  useEffect(() => {
    setTextDirection(getTextDirection(languageCode));
  }, [languageCode]);

  const handleCalculate = () => {
    // Validate that all fields are filled
    if (!currentQuantity || !currentPrice || !newPrice || !targetPrice) {
      setError(t(languageCode, 'errors.emptyFields'));
      setResult(null);
      return;
    }

    const input: CalculatorInput = {
      currentQuantity: parseFloat(currentQuantity),
      currentPrice: parseFloat(currentPrice),
      newPrice: parseFloat(newPrice),
      targetPrice: parseFloat(targetPrice),
    };

    const calcResult = calculateRequiredQuantity(input);

    if (!calcResult.isValid) {
      setError(calcResult.error || t(languageCode, 'errors.allPositive'));
      setResult(null);
      return;
    }

    setResult(calcResult.requiredQuantity);
    setResultInterpretation(
      getResultInterpretation(calcResult.requiredQuantity, languageCode)
    );
    setError(null);
  };

  const handleClear = () => {
    setItemName('');
    setCurrentQuantity('');
    setCurrentPrice('');
    setNewPrice('');
    setTargetPrice('');
    setResult(null);
    setResultInterpretation('');
    setError(null);
  };

  const styles = StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollContent: {
      paddingBottom: Spacing.xl,
    },
    headerGradient: {
      backgroundColor: colors.primary,
      paddingHorizontal: Spacing.lg,
      paddingVertical: Spacing.xl,
      marginBottom: Spacing.xl,
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
      shadowColor: colors.primary,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    headerTitle: {
      flex: 1,
    },
    appName: {
      ...Typography.title,
      color: '#FFFFFF',
      marginBottom: Spacing.sm,
      textAlign: textDirection === 'rtl' ? 'right' : 'left',
      fontSize: 28,
    },
    appSubtitle: {
      ...Typography.body,
      color: 'rgba(255, 255, 255, 0.8)',
      textAlign: textDirection === 'rtl' ? 'right' : 'left',
      fontSize: 14,
    },
    settingsButton: {
      padding: Spacing.md,
      borderRadius: 12,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    settingsButtonText: {
      fontSize: 20,
    },
    contentPadding: {
      paddingHorizontal: Spacing.lg,
    },
    inputSection: {
      marginBottom: Spacing.lg,
    },
    buttonContainer: {
      flexDirection: 'row',
      gap: Spacing.md,
      marginTop: Spacing.lg,
    },
    buttonFlex: {
      flex: 1,
    },
    disclaimer: {
      ...Typography.label,
      color: colors.textSecondary,
      textAlign: textDirection === 'rtl' ? 'right' : 'left',
      marginTop: Spacing.xl,
      paddingTop: Spacing.lg,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
  });

  const appName = getAppName(languageCode);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  if (showSettings) {
    return (
      <SettingsScreen
        onClose={() => setShowSettings(false)}
        colorScheme={colorScheme}
        themeMode={themeMode}
        setThemeMode={setThemeMode}
        languageCode={languageCode}
        setLanguageCode={setLanguageCode}
      />
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Modern Header */}
        <View style={styles.headerGradient}>
          <View style={styles.header}>
            <View style={styles.headerTitle}>
              <Text style={styles.appName}>📊 {appName}</Text>
              <Text style={styles.appSubtitle}>
                {t(languageCode, 'appSubtitle')}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.settingsButton}
              onPress={() => setShowSettings(true)}
            >
              <Text style={styles.settingsButtonText}>⚙️</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Settings Panel */}
          <View style={styles.contentPadding}>

          {/* Input Section */}
          <View style={styles.inputSection}>
            <InputField
              label={t(languageCode, 'labels.itemName')}
              placeholder={t(languageCode, 'placeholders.itemName')}
              value={itemName}
              onChangeText={setItemName}
              colorScheme={colorScheme}
              keyboardType="default"
            />

            <InputField
              label={t(languageCode, 'labels.currentQuantity')}
              placeholder={t(languageCode, 'placeholders.currentQuantity')}
              value={currentQuantity}
              onChangeText={setCurrentQuantity}
              colorScheme={colorScheme}
              keyboardType="decimal-pad"
            />

            <InputField
              label={t(languageCode, 'labels.currentPrice')}
              placeholder={t(languageCode, 'placeholders.currentPrice')}
              value={currentPrice}
              onChangeText={setCurrentPrice}
              colorScheme={colorScheme}
              keyboardType="decimal-pad"
            />

            <InputField
              label={t(languageCode, 'labels.newPrice')}
              placeholder={t(languageCode, 'placeholders.newPrice')}
              value={newPrice}
              onChangeText={setNewPrice}
              colorScheme={colorScheme}
              keyboardType="decimal-pad"
            />

            <InputField
              label={t(languageCode, 'labels.targetPrice')}
              placeholder={t(languageCode, 'placeholders.targetPrice')}
              value={targetPrice}
              onChangeText={setTargetPrice}
              colorScheme={colorScheme}
              keyboardType="decimal-pad"
            />
          </View>

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            <View style={styles.buttonFlex}>
              <ActionButton
                label={t(languageCode, 'buttons.calculate')}
                onPress={handleCalculate}
                variant="success"
                colorScheme={colorScheme}
              />
            </View>
            <View style={styles.buttonFlex}>
              <ActionButton
                label={t(languageCode, 'buttons.clear')}
                onPress={handleClear}
                variant="danger"
                colorScheme={colorScheme}
              />
            </View>
          </View>

          {/* Result */}
          {result !== null && (
            <ResultCard
              title={t(languageCode, 'results.title')}
              requiredQuantity={result}
              interpretation={resultInterpretation}
              colorScheme={colorScheme}
              hasError={false}
            />
          )}

          {/* Error */}
          {error && (
            <ResultCard
              title={t(languageCode, 'results.title')}
              requiredQuantity={0}
              interpretation=""
              colorScheme={colorScheme}
              hasError={true}
              errorMessage={error}
            />
          )}

          {/* Disclaimer */}
          <Text style={styles.disclaimer}>
            {t(languageCode, 'disclaimer')}
          </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  projectTitle: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  blueText: {
    color: '#0066FF',
  },
  redText: {
    color: '#FF0000',
  },
  projectSubtitle: {
    fontSize: 24,
    marginBottom: 16,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 24,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
