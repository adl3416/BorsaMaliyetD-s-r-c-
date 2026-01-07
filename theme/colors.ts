export type ColorScheme = 'light' | 'dark';

export const Colors = {
  light: {
    background: '#FFFFFF',
    surface: '#FFFFFF',
    text: '#000000',
    textSecondary: '#333333',
    border: '#E5E7EB',
    primary: '#3B82F6', // Modern blue
    success: '#10B981', // Green for calculate
    danger: '#EF4444', // Red for clear
    shadow: 'rgba(0, 0, 0, 0.1)',
  },
  dark: {
    background: '#0F172A',
    surface: '#1E293B',
    text: '#F1F5F9',
    textSecondary: '#94A3B8',
    border: '#334155',
    primary: '#60A5FA', // Lighter blue for dark mode
    success: '#34D399', // Lighter green
    danger: '#F87171', // Lighter red
    shadow: 'rgba(0, 0, 0, 0.3)',
  },
};

export const getColors = (colorScheme: ColorScheme) => {
  return Colors[colorScheme];
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const Typography = {
  title: {
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 34,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  body: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  label: {
    fontSize: 12,
    fontWeight: '600' as const,
    lineHeight: 16,
  },
  resultValue: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 32,
  },
} as const;
