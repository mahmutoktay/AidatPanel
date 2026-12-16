<div align="center"><img src="resources/banner.png" alt="AidatPanel Banner" width="100%" /></div>

# AidatPanel

Türkiye'deki apartman ve site yöneticileri için aidat, gider, dekont tahsilat ve talep yönetimi platformu: Flutter mobil uygulaması, Node.js API'si, admin paneli ve landing sitesi.

## Bileşenler

| Klasör | Ne | Teknoloji |
|---|---|---|
| `mobile/` | Yönetici ve sakin mobil uygulaması (Android + iOS) | Flutter (Dart ^3.11.5), Riverpod 3, go_router, Dio, Slang (TR/EN) |
| `backend/` | REST API + WebSocket + zamanlanmış işler + OCR | Node 24 LTS (ESM), Express 5, Prisma 7, PostgreSQL |
| `adminpanel/` | Platform yöneticisi paneli (backend `/api/v1/admin` üzerinden) | Express 5 + EJS, Playwright testleri |
| `web/` | Landing, fiyat, gizlilik/KVKK, hesap silme, davet (`join/`) sayfaları | Statik HTML/CSS/JS |
| `resources/` | Görseller ve eski kaynak dokümanlar | |

## Gereksinimler

- Node.js 24 LTS (en az 22) ve npm
- PostgreSQL 15+ (yerel veya Neon)
- Flutter SDK (Dart ^3.11.5; `mobile/pubspec.yaml`)
- Opsiyonel (dekont/makbuz OCR): `tesseract` (`tur+eng`), `poppler-utils`
- Mobil için Firebase yapılandırma dosyaları (`google-services.json`, `GoogleService-Info.plist`) ve imzalama anahtarları repoda yoktur; sorumlu kişiden alınır.

## Kurulum

```bash
git clone <repo-adresi> AidatPanel && cd AidatPanel

# Backend
cd backend
cp .env.example .env          # DATABASE_URL, JWT_SECRET, REFRESH_TOKEN_SECRET vb. doldur
npm ci
npx prisma generate
npx prisma migrate deploy     # şemayı veritabanına uygular

# Admin panel
cd ../adminpanel
cp .env.example .env          # ADMIN_PORT, ADMIN_API_BASE
npm ci

# Mobil
cd ../mobile
flutter pub get
dart run slang                # çeviri kodunu üretir (strings.g.dart)
```

## Çalıştırma

```bash
# Backend: http://127.0.0.1:4200/api/v1  (sağlık: GET /health)
cd backend && npm run dev

# Admin panel (varsayılan port 4300)
cd adminpanel && npm run dev

# Mobil: canlı API (https://api.aidatpanel.com)
cd mobile && flutter run -t lib/main.dart
# Mobil: yerel backend, Android emülatör (otomatik http://10.0.2.2:4200)
flutter run -t lib/main_local.dart
# Mobil: yerel backend, masaüstü / iOS simülatör
flutter run -t lib/main.dart --dart-define=API_BASE_URL=http://127.0.0.1:4200
# Mobil: sunucusuz mock arayüz (DEV rozeti)
flutter run -t lib/main_dev.dart
```

Landing için derleme adımı yoktur; `web/` içindeki dosyalar statik sunulur. Demo veri betikleri (`npm run seed:showcase`, `npm run seed:customer-demo`) ve ayrıntılar: `backend/README.md`, `mobile/README.md`.

## Test ve kontrol

```bash
# Backend (birim testler Prisma'yı mock'lar ama bu üç değişken tanımlı olmalı; sahte değer yeterli)
cd backend
DATABASE_URL=postgresql://u:p@localhost:5432/x JWT_SECRET=test REFRESH_TOKEN_SECRET=test npm test

# Mobil
cd mobile
flutter analyze --no-pub && flutter test --no-pub

# Çeviri kontrolü / kod üretimi
dart run slang
dart run build_runner build --delete-conflicting-outputs   # Freezed/JSON modelleri değişince

# Admin panel (sunucu çalışırken)
cd adminpanel && npm run test:responsive
```

CI: `.github/workflows/backend-ci.yml` ve `mobile-ci.yml`.

## Ortam değişkenleri

`backend/.env.example` ve `adminpanel/.env.example` dosyalarına bak. Gerçek değerler repoya girmez. Mobil derleme zamanı değerleri `--dart-define` ile verilir: `API_BASE_URL`, `REVENUECAT_ANDROID_KEY`, `REVENUECAT_IOS_KEY` (yoksa satın alma kapalı kalır).

## Dağıtım

Betikler repoda mevcuttur ancak yalnızca bir insan tarafından çalıştırılır. Sunucu bilgileri `deploy.local.json` içindedir (gitignore); şablonlar `*/scripts/deploy.config.example.json`.

```bash
bash backend/scripts/deploy.sh      # api.aidatpanel.com, PM2: aidapanel-api
bash adminpanel/scripts/deploy.sh   # admin.aidatpanel.com, PM2: aidat-admin
bash web/scripts/deploy.sh          # aidatpanel.com (.well-known varsayılan hariç)
```

- Sunucuda `.env`, `uploads/dekonts/` ve Firebase JSON dosyaları üzerine yazılmaz. Prisma şeması değiştiyse sunucuda `npx prisma migrate deploy` çalıştırılır.
- Reverse proxy (CloudPanel/Nginx) WebSocket için `Upgrade` ve `Connection "upgrade"` başlıklarını geçirmelidir.
- Android sürümü: `pubspec.yaml` içinde `+` sonrası build kodunu her AAB için 1 artır, sonra:

```bash
cd mobile
flutter build appbundle --release --flavor prod -t lib/main.dart --dart-define=REVENUECAT_ANDROID_KEY=goog_...
# Çıktı: build/app/outputs/bundle/prodRelease/app-prod-release.aab
```

  İmza `mobile/android/key.properties` ile yapılır (örnek: `key.properties.example`; gerçek dosya ve keystore gitignore'da). Sürüm adı (`0.6.14`) yalnızca açıkça istenirse değişir.
- iOS: `flutter build ipa --release -t lib/main.dart --dart-define=REVENUECAT_IOS_KEY=appl_... --export-options-plist=ios/ExportOptions.plist` (şablon `ExportOptions.plist.example`); insan adımları `docs/yol-haritasi/APPSTORE_CIKIS.md`.

## Dokümantasyon

- [`CONTEXT.md`](CONTEXT.md): ürün, roller, akışlar ve iş kuralları
- [`PROGRESS.md`](PROGRESS.md): güncel durum
- [`CLAUDE.md`](CLAUDE.md): AI ajanı için çalışma kuralları
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md): mimari
- [`docs/AUDIT.md`](docs/AUDIT.md): denetim bulguları
- [`docs/DECISIONS.md`](docs/DECISIONS.md): mimari kararlar
- [`docs/API.md`](docs/API.md): API referansı
- [`docs/TASARIM_KURALLARI.md`](docs/TASARIM_KURALLARI.md): tasarım kuralları (50+ yaş kullanıcılar)
- [`docs/yol-haritasi/`](docs/yol-haritasi/): faz durumu ve yol haritası
- Birim notları: [`backend/README.md`](backend/README.md), [`mobile/README.md`](mobile/README.md), [`adminpanel/ADMINPANEL.md`](adminpanel/ADMINPANEL.md)
