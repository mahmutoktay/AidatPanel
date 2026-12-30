# Mimari

## Genel bakış

Monorepo dört birimden oluşur: Flutter mobil uygulaması, Node.js REST + WebSocket API'si, API'ye vekillik eden EJS tabanlı admin paneli ve statik landing sitesi. Tüm iş kuralları ve veri erişimi `backend/` içindedir; admin panelinin kendi veritabanı yoktur.

```mermaid
flowchart LR
  App[Flutter uygulaması] -->|HTTPS JSON /api/v1| API[Express API :4200]
  App -->|WSS /api/v1/realtime| API
  App --> FAuth[Firebase Auth Phone]
  App --> RC[RevenueCat SDK]
  Admin[adminpanel EJS :4300] -->|/api/v1/admin| API
  Web[web/ statik landing + join] -.deep link.-> App
  API --> DB[(PostgreSQL)]
  API --> FS[(uploads/ disk)]
  API --> FCM[Firebase Admin / FCM]
  API --> FAuth
  API --> Resend[Resend e-posta]
  API --> SMS[Twilio / NetGsm]
  RC -->|webhook| API
  API --> OCR[Tesseract + pdfjs worker thread]
```

## Klasör yapısı

| Birim | Ana klasörler |
|---|---|
| `backend/` | `index.js` (giriş), `prisma/schema.prisma` + `migrations/`, `src/routes`, `controllers`, `services` (alt: `admin/`, `me/`, `sms/`, `email/`, `dekontStorage/`), `validators`, `middlewares`, `utils`, `constants`, `config`, `realtime`, `jobs`, `workers`, `__tests__/`, `scripts/` (deploy, seed, tanı) |
| `mobile/` | `lib/main.dart` (prod), `main_dev.dart` (mock), `main_local.dart` (yerel API); `lib/core` (constants, network, router, storage, security, theme, notifications, deep_link); `lib/features/<modül>/{data,domain,presentation}`; `lib/shared/widgets`; `lib/l10n` (Slang JSON); `test/`, `integration_test/`, `tool/` (i18n araçları); `android/`, `ios/` |
| `adminpanel/` | `src/app.js` (giriş), `src/services/apiClient.js` (backend istemcisi), `src/middleware/requireAdminSession.js` (oturum yenileme, `requirePermission`), `src/routes/*` (sayfa başına rota), `src/utils/{nav,renderPage,format,enumLabels}.js`, `src/views/partials/*-body.ejs` + `shell.ejs`, `public/css/{tokens,app}.css`, `public/js/{app.js,vendor/}`, `tests/pages.test.js` (sahte API'ye karşı sayfa/rol testleri), `tests/responsive` (Playwright), `scripts/deploy.sh` |
| `web/` | `index.html`, `fiyatlandirma.html`, `blog/`, `join/` (davet sayfası), `gizlilik.html`, `kvkk.html`, `hesap-silme.html`, `.well-known/` (assetlinks, AASA), `scripts/deploy.sh` |

Mobil modüller: `auth, dashboard, sites, buildings, apartments, dues, expenses, tickets, notifications, profile, reports, dekont, subscription, feature_tour`. Referans uygulama: `lib/features/auth/`.

## Katmanlar ve sorumluluklar

**Backend:** `route → controller → service → Prisma → PostgreSQL`.
- Route: yol, `authMiddleware`/`roleMiddleware`, Zod `validate` bağlar; iş kuralı bilmez.
- Controller: istek-yanıt döngüsü, `asyncHandler` ile sarılı; yanıt `{success, message, data}`.
- Service: iş kuralları ve Prisma erişimi (ayrı repository katmanı yoktur). Sahiplik kontrolleri `src/utils/access.js`.
- `errorHandler.js` `HttpError` ve Prisma hatalarını (örn. P2014 → 409) tek biçime çevirir.

**Mobil:** `presentation → domain ← data`. `domain/entities` saf Dart (Equatable); `data/models` Freezed DTO (`.toEntity()`); `data/datasources` Dio çağrıları; `data/repositories` domain arayüzünü uygular. Presentation datasource'a doğrudan erişmez; Riverpod 3 `Notifier`/`NotifierProvider` (codegen yok) kullanır. Datasource/repository `context.t` çağırmaz, hata anahtarı döner; çeviri UI'da yapılır. Endpoint yolları `lib/core/constants/api_constants.dart`'ta.

## Veri modeli

Prisma 7 + PostgreSQL; 28 model, 11 enum, 30 migrasyon. Ana ilişkiler:

- `User` (`MANAGER`/`RESIDENT`) → yönettiği `Site[]` ve `Building[]`; sakin için `Apartment` ile bire bir (`apartmentId @unique`).
- `Site 1─n Building 1─n Apartment 1─n Due`; `Apartment 1─n InviteCode`, `Ticket`, `Dekont`.
- `Expense` (bina) ve `SiteExpense` (site) → `DueExpenseCarryforward` (daire başına pay) → aidata yansır.
- `Dekont` → `DekontDueAllocation` (hedef aidatlar) ve `DuePayment` (gerçekleşen ödeme).
- `Ticket` → `TicketUpdate`, `TicketReport`, `TicketCreationRestriction`; `TicketRestrictionAuditLog` append-only.
- `UserSession`, `PasswordResetToken`, `PhoneOtpToken`, `Notification`, `Subscription` (kullanıcı başına 1 kayıt), `PromoGrant`.
- Admin tarafı: `AdminUser`, `AdminAuditLog`, `AdminNotification`, `DbBackup`, `UserActivityDaily`.

**Para ve tarih tipleri:** tüm tutarlar Prisma `Decimal` (`@db.Decimal(10,2)`; OCR/ödeme alanlarında `(12,2)`): `Due.amount`, `Expense.amount/perUnitAmount`, `SiteExpense.*`, `Building/Site.dueAmount`, `DueExpenseCarryforward.amount`, `DuePayment.amount`, `Dekont.parsedAmount`. Servis katmanında yaklaşık 49 yerde `Number()`/`toFixed` dönüşümü vardır (bkz. Bilinen sınırlamalar). Tarihler `DateTime` (UTC); `Due` ayrıca `month`/`year` tamsayıları taşır. Para birimi `currency` alanı, varsayılan `TRY`.

## Kimlik doğrulama ve yetkilendirme

- **Giriş:** yönetici ve sakin e-posta/telefon + şifre (bcrypt). Sakin telefon doğrulaması Firebase Phone Auth: mobil ID token'ı `POST /auth/firebase-phone`'a gönderir, `firebasePhoneAuthService.js` `verifyIdToken` (iptal kontrollü) ile doğrular, `User.firebaseUid` bağlanır. Eski SMS OTP (`otpService.js`: Twilio Verify / Twilio / NetGsm) şifre sıfırlama SMS'inde ve eski akışlarda duruyor.
- **Token:** access JWT 15 dk (`{id, role, rv, sid}`), refresh 30 gün. Çıkışta `User.refreshTokenVersion` artar; `rv` uyuşmazsa refresh geçersiz. `UserSession.lastTokenHash` (SHA-256) refresh tekrar kullanımını (replay) yakalar. Mobil 401'de `token_refresh_service.dart` ile yeniler; token'lar yalnızca `flutter_secure_storage`'da.
- **Roller:** `roleMiddleware.js` ile route bazlı (`MANAGER` / `RESIDENT`). `deletedAt` dolu kullanıcı reddedilir.
- **Kaynak kapsamı:** her yönetici işlemi `assertManagerOwnsBuilding/Site/Expense/SiteExpense`, sakin işlemi `assertResidentOwnsApartment`, talep erişimi `assertCanAccessTicket` ile kontrol edilir (`src/utils/access.js`). Başka yöneticinin kaynağı 404/403 döner.
- **Admin:** ayrı `AdminUser` + `ADMIN_JWT_SECRET`; `adminAuthMiddleware.js`, ayrı rate limit, isteğe bağlı `ADMIN_ALLOWED_IPS` (tüm `/admin` uçları). Rol/izin matrisi `__tests__/adminRoutesPermissions.test.js`'te; yeni admin ucu oraya da yazılmalı. Admin paneli token'ları `admin_token`/`admin_refresh` çerezlerinde tutar.
- **İstemci IP'si:** `config/network.js`; API ve panel yalnız aynı makineden gelen `X-Forwarded-For`'a güvenir (`trust proxy: loopback`) ve üretimde 127.0.0.1 dinler. Uygulama → nginx → API; admin: Cloudflare → nginx → panel → API (panel IP'yi `X-Forwarded-For` ile iletir).
- **Rate limit:** `rateLimitMiddleware.js`: genel API (geçerli belirteçte kişi, yoksa IP başına; `utils/apiRateLimitKey.js`), `/auth`, OTP, hassas uçlar, dekont yükleme; `adminRateLimitMiddleware.js` admin için. Üretim değerleri yalnızca `NODE_ENV=production`'da.
- **Mobil ek önlem:** `api.aidatpanel.com` için sertifika sabitleme (`certificate_pinning.dart`).

## Kritik akışlar

1. **Dekont → ödeme:** `routes/dekontRoutes.js` → `dekontService.js` → `dekontStorageService.js` (multer geçici dizin, 10 MB, magic-byte kontrolü, SHA-256 mükerrer kontrolü) → `dekontPipelineQueue.js` (süreç içi kuyruk) → `dekontOcrRunner.js` (pdfjs metin / Tesseract, `workers/dekontOcr.worker.js`) → `dekontVerificationService.js` (IBAN, referans no, tutar; banka profilleri `constants/bankReceiptProfiles.js`) → `dekontBusinessRulesService.js` → `dekontPaymentService.js` (`DuePayment` + `DekontDueAllocation`) → `dekontNotificationService.js`.
2. **Gider → aidat:** `expenseService.js` (CRUD, makbuz OCR `expenseOcrService`) → `dueExpenseRecalcService.js` (daire başı pay, `DueExpenseCarryforward`, ödeme kırılımı). Site gideri: `siteExpenseService.js` → `siteExpenseAllocationService.js` → aynı recalc.
3. **Bildirim:** olay → `notificationService.js` (DB) → `notificationDeliveryService.js` → `realtime/realtimeHub.js` (WebSocket, açık uygulama) ve `pushService.js` (FCM). Mobilde `lib/core/notifications` WebSocket, FCM ve polling kaynaklarını birleştirir. WebSocket `REALTIME_WS_ENABLED=true` ile açılır.
4. **Abonelik:** RevenueCat → `POST /subscription/webhook/revenuecat` (`revenueCatWebhookAuth.js`, bearer secret) → `subscriptionService.js` → `Subscription`. Kota: `buildingQuotaService.js`; yönetici özeti `GET /me/subscription` (`usage.buildings`, `limits.buildings`).
5. **Talep kısıtlama:** `apartmentTicketRestrictionRoutes.js` → `ticketModerationService.js` (3 günlük `expiresAt`, audit log); kısıtlı sakin `ticketService.js` içinde `assertCanCreateTicket` ile engellenir; `jobs/ticketRestrictionExpiryJob.js` süresi dolanları işler.

## Dış servisler ve yapılandırma

| Servis | Env değişkeni | Dosya |
|---|---|---|
| PostgreSQL | `DATABASE_URL`, `PG_POOL_MAX`, `PRISMA_DATABASE_ADAPTER` | `src/config/db.js`, `prisma.config.ts` |
| JWT | `JWT_SECRET`, `REFRESH_TOKEN_SECRET`, `JWT_EXPIRES_IN`, `REFRESH_TOKEN_EXPIRES_IN` | `utils/generateTokens.js`, `utils/verifyAccessToken.js` |
| Firebase Admin (FCM, Phone Auth doğrulama) | `FIREBASE_SERVICE_ACCOUNT_JSON` / `_PATH`, `FIREBASE_PROJECT_ID` | `src/config/firebase.js`, `pushService.js`, `firebasePhoneAuthService.js` |
| Resend | `RESEND_API_KEY`, `RESEND_FROM_EMAIL` | `services/email/resendEmail.js` |
| SMS | `SMS_PROVIDER`, `TWILIO_*`, `NETGSM_*` | `services/sms/*`, `otpService.js` |
| RevenueCat | `REVENUECAT_WEBHOOK_SECRET`, `REVENUECAT_API_KEY` | `middlewares/revenueCatWebhookAuth.js`, `subscriptionService.js` |
| Dekont / OCR | `DEKONT_*`, `TESSERACT_CMD`, `TESSERACT_LANG` | `config/dekont.js`, `utils/runTesseract.js` |
| Job'lar | `DUE_AUTO_GENERATE_ENABLED`, `TICKET_RESTRICTION_JOB_ENABLED` (+ `*_INTERVAL_MS`) | `src/jobs/*` |
| Admin | `ADMIN_JWT_SECRET`, `ADMIN_ALLOWED_IPS`, `ADMIN_BACKUP_DIR`, `PG_DUMP_PATH` | `adminAuthMiddleware.js`, `services/admin/*` |
| Admin panel | `ADMIN_PORT`, `ADMIN_API_BASE`, `ADMIN_COOKIE_SECURE` | `adminpanel/src/app.js`, `src/services/apiClient.js` |
| Mobil (derleme zamanı) | `API_BASE_URL`, `USE_LOCAL_BACKEND`, `LOCAL_API_BASE_URL`, `REVENUECAT_ANDROID_KEY`, `REVENUECAT_IOS_KEY`, `RECAPTCHA_*_SITE_KEY` | `lib/core/constants/api_constants.dart` |

Şablon: `backend/.env.example`, `adminpanel/.env.example`. Not: `AIDATPANEL_API_BASE` (`src/scripts/notificationDemo.js`), `DEKONT_DEBUG`, `LOG_LEVEL`, `PRISMA_DATABASE_ADAPTER`, `TESSERACT_CMD`, `TESSERACT_LANG` kodda okunur ama backend `.env.example` içinde yoktur.

## Dağıtım

Dağıtım betikleri repoda mevcuttur ve yalnızca insan tarafından çalıştırılır. Sunucu yolu/kullanıcı bilgileri `deploy.local.json` içindedir (gitignore); şablon `*/scripts/deploy.config.example.json`.

| Birim | Betik | Hedef | Süreç |
|---|---|---|---|
| Backend | `backend/scripts/deploy.sh` | `api.aidatpanel.com` (CloudPanel Nginx reverse proxy → port 4200) | PM2 `aidapanel-api` (t harfi yok) |
| Admin panel | `adminpanel/scripts/deploy.sh` | `admin.aidatpanel.com` (Cloudflare → nginx → canlıda port 4250) | PM2 `aidat-admin` |
| Landing | `web/scripts/deploy.sh` | `aidatpanel.com` (statik) | Süreç yok; `.well-known` varsayılan hariç, `--include-well-known` ile dahil |

- Backend `.env`, `uploads/dekonts/` ve Firebase JSON'ları asla üzerine yazılmaz. Prisma şeması değişince sunucuda `npx prisma migrate deploy` gerekir.
- Nginx WebSocket için `Upgrade` ve `Connection "upgrade"` başlıklarını geçirmelidir.
- Mobil: `flutter build appbundle --release --flavor prod -t lib/main.dart --dart-define=REVENUECAT_ANDROID_KEY=...`; imza `android/key.properties` ile (repoda yok). iOS: `flutter build ipa` (Team ve profil Xcode'da). Ayrıntı: `README.md`.
- CI: `.github/workflows/backend-ci.yml` (PostgreSQL 16, `prisma migrate deploy`, `npm test --coverage`), `mobile-ci.yml` (`dart run slang`, `flutter analyze`, `flutter test`).

## Bilinen sınırlamalar

Ayrıntı ve öncelikler `docs/AUDIT.md`'de. Mimariyi ilgilendirenler:

- Zamanlanmış job'lar (`dueAutoGenerateJob`, `ticketRestrictionExpiryJob`, `adminActivityJob`) süreç içi zamanlayıcıdır ve kilit kullanmaz; birden çok süreç/instance çalışırsa çift çalışabilir.
- Dekont/OCR kuyruğu (`dekontPipelineQueue.js`) süreç içidir; yeniden başlatmada bekleyen işler kalıcı değildir, yatay ölçeklenmez.
- Para alanları `Decimal` olsa da servislerde `Number()` dönüşümleri kayan nokta riski taşır.
- Talep ekleri (`GET /tickets/:ticketId/attachment`) ve profil fotoğrafları (`GET /me/avatars/:filename`) erişim kontrollü uçlardan sunulur; dekont/makbuz dosyaları da öyle. Statik `/uploads/*` yalnızca `LEGACY_PUBLIC_UPLOADS=true` ile (eski mobil sürümler için geçiş penceresi) açılır [SEC-06]. Mobil bu görselleri `AuthNetworkImage` (Authorization başlığı + bellek LRU) ile gösterir.
- Büyük servis dosyaları (`otpService` ~900, `dueExpenseRecalcService` ~665, `authService` ~630, `reportDataService` ~620 satır) bölünmeye adaydır.
- `adminpanel/ecosystem.config.cjs` süreç adı `aidatpanel-admin`, canlıdaki PM2 adı `aidat-admin`; tutarsızdır.
- Android'de Play Integrity / App Check yoktur; Firebase Phone Auth koruması reCAPTCHA Enterprise'a dayanır.
- Mobil test kapsamı sınırlıdır (6 birim/widget dosyası + 1 entegrasyon testi).
