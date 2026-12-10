# AidatPanel — App Store / TestFlight Çıkış Checklist

**Amaç:** iOS TestFlight → App Store Review için teknik + insan adımları (tek kaynak).  
**Sürüm (TestFlight varsayılan):** `0.6.14+2000000026` — `1.0.0` bump yalnızca açık onay ile.  
**Bundle ID:** `com.aidatpanel.mobile` · **Team:** Fahrettin KARAGUZEL (`77462Y5U57`)  
**İlgili:** `FAZ_DURUMU.md` FAZ 7 · `mobile/CLAUDE.md` (iOS) · `mobile/README.md` (iOS)

```
Kod / AASA hazır → PLA + Banking → APNs → App Store Connect meta
  → Abonelik SKU → RevenueCat iOS → IPA → TestFlight → (onay) 1.0.0 Review
```

---

## 0. Kod tarafı (repo — tamamlandı / doğrula)

- [x] Team `77462Y5U57` Automatic Signing (`ios/Runner.xcodeproj`)
- [x] `GoogleService-Info.plist` (`ios/Runner/`)
- [x] `PrivacyInfo.xcprivacy` (tracking yok; DeviceID, UserID, Crash, Purchase, Phone, Email, Name + Required Reason API)
- [x] Push: Debug `Runner.entitlements` (`aps-environment=development`); Release/Profile `RunnerRelease.entitlements` (`production`)
- [x] Associated Domains: `applinks:aidatpanel.com`
- [x] Deep link şema: `aidatpanel://` (`Info.plist`)
- [x] `ITSAppUsesNonExemptEncryption = false`
- [x] FCM: iOS APNs token bekleme (`fcm_service.dart`)
- [x] Crashlytics iOS (`main.dart`)
- [x] AASA: `77462Y5U57.com.aidatpanel.mobile` — canlı (`bash web/scripts/deploy.sh --include-well-known`, 2026-11-08 doğrulandı)
- [x] Export şablon: `mobile/ios/ExportOptions.plist.example` (Team dolu); yerel `ExportOptions.plist` gitignore
- [x] IPA archive doğrulama (2026-11-08): `0.6.14+2000000026` → `mobile/build/ios/ipa/*.ipa` (Team `77462Y5U57`). `REVENUECAT_IOS_KEY` olmadan üretildi → satın alma no-op; TestFlight öncesi `appl_...` ile yeniden build et.

---

## B1. Paid Applications Agreement (PLA) — KRİTİK BLOK

Account Holder hesabı gerekir.

1. [App Store Connect](https://appstoreconnect.apple.com) → **Agreements, Tax, and Banking**.
2. **Paid Applications** sözleşmesini kabul et.
3. **Banking** + **Tax** (Türkiye) bilgilerini tamamla.
4. Tüm satırlar **Active** olmalı.

Blok kalkmadan: abonelik ürünü “Ready to Submit” olmaz; ücretli app Review’a gönderilemez.

---

## B2. App ID / capability

1. [developer.apple.com](https://developer.apple.com) → Certificates, Identifiers & Profiles → **Identifiers**.
2. Bundle ID: **`com.aidatpanel.mobile`** (Xcode ile birebir).
3. Açık olmalı: **Push Notifications**, **Associated Domains**.
4. Xcode Signing: Team **`77462Y5U57`** — Personal (free) Team kullanma.

---

## B3. APNs → Firebase — PUSH BLOĞU

1. Apple Developer → **Keys** → **(+)** → **Apple Push Notifications service (APNs)**.
2. `.p8` dosyasını bir kez indir; **Key ID** + Team ID (`77462Y5U57`) not et (yeniden indirilemez).
3. Firebase Console → proje **aidatpanel** → Project settings → **Cloud Messaging** → iOS app  
   `1:959446516084:ios:90cb13358c309e68ee2c21` → APNs Authentication Key yükle.
4. Fiziksel iPhone: bildirim izni → log  
   `[FCM] Cihaz token alındı` ve `[FCM] PUT /me/fcm-token başarılı`.

Simülatör push güvenilir değil.

---

## B4. App Store Connect — uygulama + metadata

1. **My Apps** → **(+)** → iOS, Bundle `com.aidatpanel.mobile`, ad **AidatPanel**.
2. **Kategori:** Finance — **Kids Category seçme**.
3. **Privacy Policy:** `https://aidatpanel.com/gizlilik.html`
4. **App Privacy:** hesap, iletişim (telefon/e-posta), cihaz ID, crash; tracking yok; reklam yok.  
   Hesap silme: Profil → hesap sil (`delete_account_sheet`) — Review notunda belirt.
5. **Encryption:** exempt / standard (Info.plist `ITSAppUsesNonExemptEncryption=false` ile uyumlu).
6. Ekran görüntüleri: en az iPhone 6.7" (yönetici dashboard, aidat, dekont, abonelik).
7. Açıklama, anahtar kelimeler, destek URL `https://aidatpanel.com`.
8. **Age Rating** anketi.
9. **Review Information — demo:**
   - Yönetici: `abdullah@demo.com` / `Demo123.` (seed: `backend/scripts/seed-customer-demo.js`)
   - Sakin: davet kodu + Firebase Phone Auth (Reviewer’a SMS/sandbox notu yaz)
   - Ödeme: mağaza aboneliği (sandbox); daire aidatı = havale + dekont (sanal POS yok)

---

## B5. Abonelik ürünleri (App Store Connect)

Kod / RevenueCat product ID’leri (`mobile/lib/core/constants/subscription_constants.dart`):

| Product ID | Plan | Hedef fiyat |
| --- | --- | --- |
| `aidatpanel_monthly` | Temel aylık | ₺200 |
| `aidatpanel_annual` | Temel yıllık | ₺2000 |
| `aidatpanel_business_monthly` | Business aylık | ₺400 |
| `aidatpanel_business_annual` | Business yıllık | ₺4000 |

1. App → **Subscriptions** → Group (ör. `AidatPanel Pro`).
2. 4 auto-renewable; localization TR (+ EN).
3. Review screenshot + abonelik açıklama metni (Apple zorunlu).
4. PLA Active olmadan bu adım bitmez.

---

## B6. RevenueCat iOS

1. RevenueCat → App Store app bağla (`com.aidatpanel.mobile`) + App Store Connect API / shared secret.
2. Aynı 4 product ID; default offering’e Temel + Business (Android ile aynı yapı).
3. Entitlement (AidatPanel Pro) iOS ürünlerine bağlı olsun.
4. Public iOS API key (`appl_...`) → IPA build `--dart-define=REVENUECAT_IOS_KEY=appl_...`  
   (yoksa `RevenueCatService` no-op; satın alma kapalı).
5. Mevcut webhook: `POST /api/v1/subscription/webhook/revenuecat` — sandbox satın alma ile `store=ios` doğrula.

---

## B7. IPA → TestFlight → Review

```bash
cd mobile
flutter pub get
cd ios && pod install && cd ..
cp ios/ExportOptions.plist.example ios/ExportOptions.plist
flutter build ipa --release -t lib/main.dart \
  --dart-define=REVENUECAT_IOS_KEY=appl_... \
  --export-options-plist=ios/ExportOptions.plist
```

Çıktı: `mobile/build/ios/ipa/*.ipa` → Transporter / Organizer → TestFlight.

TestFlight smoke: giriş, FCM tray, abonelik sandbox, `https://aidatpanel.com/join?code=...`  
Regresyon: `checklist.md` §0–3 + §6–9 (iOS).

**1.0.0:** yalnızca kullanıcı onayı → `pubspec.yaml` bump + build number artır + yeni IPA + Submit for Review.

---

## B8. Sık red riskleri

- Abonelik meta / fiyat / review screenshot eksik.
- Privacy Policy veya App Privacy uyumsuz.
- Hesap silme yolu Review notunda yok.
- AASA yanlış Team ID → universal link kırılır.
- Guideline 3.1.1: abonelik dışı “uygulama içi aidat ödemesi” vaadi — metinde **havale + dekont** net olsun (online POS Faz 9+).

---

## İnsan checklist (işaretle)

- [ ] B1 PLA + Banking + Tax Active
- [ ] B2 App ID Push + Associated Domains
- [ ] B3 APNs .p8 → Firebase
- [ ] B4 Connect metadata + ekran görüntüleri + Review notu
- [ ] B5 4 abonelik ürünü Ready
- [ ] B6 RevenueCat iOS + `appl_` key
- [ ] B7 TestFlight smoke OK
- [ ] (Sonra) 1.0.0 onay + App Store Review submit
