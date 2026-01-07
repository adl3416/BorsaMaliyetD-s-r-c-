import { getAppName, getDeviceLanguage } from '@/localization/i18n';
import { Colors, Spacing, Typography } from '@/theme/colors';
import React, { useEffect, useState } from 'react';
import {
    Animated,
    StyleSheet,
    Text,
    useColorScheme
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const colorScheme = useColorScheme() || 'light';
  const colors = Colors[colorScheme];
  const [fadeAnim] = useState(new Animated.Value(0));

  const deviceLanguage = getDeviceLanguage();
  const appName = getAppName(deviceLanguage);

  useEffect(() => {
    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();

    // Auto finish after 2.5 seconds
    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        onFinish();
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, [fadeAnim, onFinish]);

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
    } as const,
    content: {
      alignItems: 'center',
    } as const,
    icon: {
      fontSize: 80,
      marginBottom: Spacing.lg,
    } as const,
    title: {
      fontSize: 32,
      fontWeight: Typography.title.fontWeight,
      lineHeight: Typography.title.lineHeight,
      color: '#FFFFFF',
      textAlign: 'center',
      marginBottom: Spacing.sm,
    } as const,
    subtitle: {
      fontSize: 16,
      fontWeight: Typography.body.fontWeight,
      lineHeight: Typography.body.lineHeight,
      color: 'rgba(255, 255, 255, 0.8)',
      textAlign: 'center',
    } as const,
    dot: {
      fontSize: 24,
      color: '#FFFFFF',
      marginTop: Spacing.xl,
    } as const,
  });

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
          },
        ]}
      >
        <Text style={styles.icon}>📊</Text>
        <Text style={styles.title}>{appName}</Text>
        <Text style={styles.subtitle}>Maliyet Hesaplayıcı</Text>
        <Text style={styles.dot}>•••</Text>
      </Animated.View>
    </SafeAreaView>
  );
};
