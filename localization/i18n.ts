import * as Localization from 'expo-localization';

export type LanguageCode = 'tr' | 'en' | 'de' | 'pt' | 'ar';

const supportedLanguages: LanguageCode[] = ['tr', 'en', 'de', 'pt', 'ar'];

// Import all translations
import ar from './translations/ar.json';
import de from './translations/de.json';
import en from './translations/en.json';
import pt from './translations/pt.json';
import tr from './translations/tr.json';

const translations = {
  tr,
  en,
  de,
  pt,
  ar,
};

// Get device language
export const getDeviceLanguage = (): LanguageCode => {
  try {
    const locales = Localization.getLocales();
    const locale = locales && locales[0] ? locales[0].languageCode : 'en';
    const languageCode = (locale || 'en').split('-')[0].toLowerCase() as LanguageCode;
    
    return (supportedLanguages.includes(languageCode) ? languageCode : 'en') as LanguageCode;
  } catch (error) {
    return 'en';
  }
};

// Get device direction (for RTL support)
export const getTextDirection = (languageCode: LanguageCode): 'ltr' | 'rtl' => {
  return languageCode === 'ar' ? 'rtl' : 'ltr';
};

export const getAppName = (languageCode: LanguageCode): string => {
  return translations[languageCode]?.appName || translations.en.appName;
};

export const t = (languageCode: LanguageCode, key: string, defaultValue?: string): string => {
  const keys = key.split('.');
  let value: any = translations[languageCode] || translations.en;
  
  for (const k of keys) {
    value = value?.[k];
    if (value === undefined) {
      value = translations.en;
      for (const ek of keys) {
        value = value?.[ek];
      }
      break;
    }
  }
  
  return (value as string) || defaultValue || key;
};
