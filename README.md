# BOS React Native Mobil App

Expo framework kullanan modern bir React Native uygulaması. TypeScript desteği, React Router, ve Expo araçlarıyla tam yüklü.

## Hızlı Başlangıç

### Sistemde Node.js yüklü olması gerekir
```bash
node --version  # v22.13.0 veya daha yeni
```

### 1. Projeyi Çalıştırma

```bash
npm start
```

Bu komut Expo Metro Bundler'ı başlatır. Ardından şu seçeneklerden birini kullanabilirsiniz:

- **Web**: Tarayıcıda çalıştırmak için `w` tuşuna basın (otomatik: http://localhost:8081)
- **Android**: Android emülatöründe çalıştırmak için `a` tuşuna basın
- **iOS**: iOS simulator'da çalıştırmak için `i` tuşuna basın (macOS gerekli)
- **Expo Go**: QR kod taratarak Expo Go uygulamasında deneme yapın

### 2. Kod Yazma

`app/` dizini içindeki dosyaları düzenleyin. Proje [file-based routing](https://docs.expo.dev/router/introduction) kullanmaktadır.

```
app/
├── _layout.tsx        # Ana layout ve navigasyon
├── (tabs)/            # Tab navigasyonu
│   ├── _layout.tsx
│   ├── index.tsx
│   └── explore.tsx
└── modal.tsx          # Modal ekran
```

### 3. Projeyi Temizleme

```bash
npm run reset-project
```

Bu komut örnek kodu yedekler ve temiz bir proje oluşturur.

## Proje Yapısı

```
bosreacnative/
├── app/               # Uygulama ekranları (file-based routing)
├── components/        # Yeniden kullanılabilir bileşenler
├── constants/         # Sabit değerler
├── hooks/             # Custom React hooks
├── assets/            # Görseller, fontlar
├── package.json       # Bağımlılıklar
├── tsconfig.json      # TypeScript konfigürasyonu
├── app.json           # Expo konfigürasyonu
└── README.md          # Bu dosya
```

## Gerekli Bağımlılıklar

- **React 19.1.0**: UI framework
- **React Native**: Mobil framework
- **Expo 54.0.30**: Native geliştirme araçları
- **Expo Router 6.0**: Dosya tabanlı yönlendirme
- **TypeScript**: Tip güvenliği

## Geliştirme Araçları

- **expo-router**: Sayfa navigasyonu
- **@react-navigation**: Navigasyon bileşenleri
- **expo-constants**: Konfigürasyon yönetimi
- **expo-font**: Özel fontlar
- **expo-image**: Optimized görüntü yükleme
- **expo-vector-icons**: Icon setleri

## Faydalı Komutlar

```bash
# Projeyi başlat
npm start

# Web tarayıcıda açılabilir durumda başlat
npm run web

# Android emülatöründe çalıştır
npm run android

# iOS simulator'da çalıştır (macOS)
npm run ios

# ESLint kontrolü
npm run lint

# Projeyi sıfırla
npm run reset-project
```

## Debugging

### VS Code ile
F5 tuşuna basın veya React Native Tools extension kullanın.

### Expo DevTools
`http://localhost:8081` adresine bir tarayıcı sekmesi açın ve DevTools seçeneklerini kullanın.

### React DevTools
```bash
npm install -g react-devtools
react-devtools
```

## Kaynaklar

- [Expo Belgeleri](https://docs.expo.dev/)
- [React Native Belgeleri](https://reactnative.dev/)
- [Expo Router Öğretici](https://docs.expo.dev/router/introduction/)
- [TypeScript + React Rehberi](https://www.typescriptlang.org/docs/handbook/react.html)

## Topluluk

- [Expo Discord](https://chat.expo.dev)
- [React Native Community](https://reactnative.dev/community/overview)
- [GitHub Issues](https://github.com/expo/expo/issues)

---

**Hazırlık Tarihi**: Ocak 2026
