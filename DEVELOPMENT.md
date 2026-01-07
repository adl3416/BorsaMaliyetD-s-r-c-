# React Native Geliştirme Kuralları

## Proje Yapısı

```
app/
├── _layout.tsx          # Root layout (navigasyon)
├── (tabs)/              # Tab navigasyonu grubu
│   ├── _layout.tsx      # Tab layout
│   ├── index.tsx        # Home screen
│   └── explore.tsx      # Explore screen
├── modal.tsx            # Modal örneği
└── +not-found.tsx       # 404 sayfası

components/
├── ThemedText.tsx       # Tema destekli metin
├── ThemedView.tsx       # Tema destekli görünüm
├── TabBarIcon.tsx       # Tab bar ikonu
└── ... diğer bileşenler

constants/
├── Colors.ts            # Renk paleti
└── ... diğer sabitler

hooks/
├── useColorScheme.ts    # Tema hook
└── useThemeColor.ts     # Tema rengi hook
```

## Geliştirme İş Akışı

### 1. Yeni Ekran Oluşturma

```typescript
// app/screens/MyScreen.tsx
import { StyleSheet, Text, View } from 'react-native';
import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';

export default function MyScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Hoşgeldiniz</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
```

### 2. Navigasyon Ekleme

Expo Router dosya yapısını kullanır:
- `app/` dizinine dosya ekleyin
- Otomatik olarak route oluşturulur
- `/app/profiles/[id].tsx` → `/profiles/123` rotası

### 3. Hook Kullanımı

```typescript
import { useColorScheme } from '@/hooks/useColorScheme';

export default function MyComponent() {
  const colorScheme = useColorScheme();
  
  return (
    <View style={{ backgroundColor: colorScheme === 'dark' ? '#000' : '#fff' }}>
      {/* İçerik */}
    </View>
  );
}
```

## TypeScript Kuralları

- `.tsx` → React bileşenleri
- `.ts` → Utility fonksiyonları ve types
- Türler için `Types.ts` dosyaları oluşturun
- `@/` import alias'ı kullanın

## Komutlar

```bash
# Geliştirme sunucusu başlat
npm start

# Web'de çalıştır
npm run web

# TypeScript kontrol et
npx tsc --noEmit

# Lint kontrol
npm run lint

# Daha fazla komut
npm run
```

## Best Practices

1. **Bileşen Yapısı**: Küçük, yeniden kullanılabilir bileşenler oluşturun
2. **Stil**: StyleSheet.create() kullanın (performans için)
3. **State Yönetimi**: Context API veya Redux (gerekirse)
4. **Dosya İsimleri**: camelCase veya kebab-case kullanın
5. **İmportlar**: Göreceli yerine `@/` alias'ı tercih edin

## Hata Giderme

**Port 8081 zaten kullanılıyorsa:**
```bash
lsof -i :8081  # Process ID'yi bul
kill -9 <PID>  # Öldür
npm start      # Yeniden başlat
```

**node_modules sorunları:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**Cache temizleme:**
```bash
npm start -- --reset-cache
```

## Faydalı Kaynaklar

- [Expo Router Docs](https://docs.expo.dev/router/introduction/)
- [React Native Styling](https://reactnative.dev/docs/style)
- [TypeScript + React](https://www.typescriptlang.org/docs/handbook/react.html)
