# İlerleme arşivi

PROGRESS.md'den taşınan eski oturum günlükleri.

## 2026-12-16 (gece)
- Commitler: eec2434 (ADM-01), c1f6382/3f1840b (ADM-02), mobil 731ca22..b752bd6 (UX-20..38), hata mesajları bd6fd31..4c4f85b (ERR), 0ccb499/4aa9b2b (ADM-03), 8a9ec2c (ADM-04, E2E'de bulundu), 4c1da3f (ADM-06 = verifier NEW-1..6), 56a8ca0 (UX-40), 497b735 (UX-41).
- Admin panel E2E (yerel backend + QA DB): hatalı şifre, zorunlu TOTP kurulumu, 10 kurtarma kodu, 15 sayfa, davet → Destek rolü (Ekip menüsü yok, Yedekler 403).
- Ekran kontrolü: admin panel Firefox headless (açık/koyu, 1440/420); mobil emülatörde yönetici akışı.
- Merge + push: `main` 4aac485 (dal `claude/denetim-20261211` da push edildi). Deploy: API + migration, admin panel (PM2 açılış servisi, `NODE_ENV=production`), web. Emülatör kapatıldı, yerel süreçler durduruldu.
- Durduruldu: Android derlemesi (donanım kaynaklı dosya sistemi bozulması riski), imzalı AAB/APK (`key.properties` yok).

## 2026-12-11

- Güvenlik ayarları ve `.gitignore` (7b44cd2); keşif + 5 paralel denetim → `docs/AUDIT.md`.
- CLAUDE.md (kök/backend/mobile), CONTEXT.md, DECISIONS.md, README; Cursor dosyaları `docs/arsiv/cursor/` (f8d233a).
- Düzeltmeler (68ccddb..710168c): SEC-01/02/03/08/14/17/20/22/23, ARC-01/02/03/16/26, TST-01/02/03, DEP-01/03/07/15, UX-01/02/04, DOC-03.
- Python yamaları 8 CRLF dosyayı LF'e çevirmişti; 3793fb6 ile geri alındı (DEP-16).
- Doğrulama sonrası ekler: ARC-03 devamı (3894f51), ARC-26 (4b60ab4), SEC-22 (068758e), ARC-16 (21b7465), SEC-23 + TST-03 dekont erişimi, ARC-02 uç durumları (e436a54).
- Kullanıcı köklü işleri onayladı (SEC-09/15 hariç) → DECISIONS #5 (cd50ea0, 6a3b66e).

## 2026-12-16 (iyileştirme turları)
- Üçüncü tur verifier: ARC-22/SEC-07 kabul, SEC-06 kısmi → d380626 ile kapandı (hesap silmede `force_logout`, çıkışta `AuthImageCache.clear()`). Açık not: testler gerçek `backend/uploads/*` dizinine geçici dosya yazıyor (NEW-4, düşük).
- SEC-06 (6b0852d): `GET /me/avatars/:filename`, `GET /tickets/:id/attachment`; statik /uploads kapalı (`LEGACY_PUBLIC_UPLOADS` geçiş anahtarı); mobil `AuthNetworkImage`. `cached_network_image` bağımlılığı artık kullanılmıyor, `pubspec` temizliği Flutter 3.47.9 ile `pub get` sonrası yapılacak.
- ARC-22 (4b03f7d): bina silince dekont/makbuz/talep ekleri commit sonrası diskten silinir. SEC-07: ortak `accountAnonymizationService` (avatar, firebaseUid + Firebase kullanıcısı, oturum/bildirim, talep eki, dekont ham metni/gönderen IBAN, Due ad kopyası); dekont dosyaları ve talep metinleri anonim kayıt olarak kalır.
- Birinci tur (8606be0..53958e4): SEC-19/21/25/13/16/04/05/18, ARC-18/15/23/06/11, TST-07 → verifier kabul (SEC-18/ARC-11/SEC-05/SEC-13 kısmi); takip düzeltmeleri 49de866.
- İkinci tur: SEC-11, ARC-04, DEP-05, OPS-01/DEP-09, DEP-12, UX-03/05..13, ARC-21 (gösterim), ARC-14, TST-05/06/09, ARC-07/08.
- Verifier ikinci tur: SEC-11 regresyonu + UX-07/UX-03/UX-12/ARC-08 kalıntıları düzeltildi. Açık not: ARC-07 ekranlarında `apartment_details_sheet` kısıt yüklenirken Düzenle/Sakini çıkar düğmeleri no-op (özgün davranış), `profile_details_screen` temizle düğmesi 48dp (cihazda bak).
- Eski günlük `docs/progress-arsiv.md`'ye taşındı.

### 2. tur (verifier'a verilen aralık 53958e4..HEAD)

SEC-11, UX-03/05/06/07/08/09/10/11/12/13, ARC-21 (mobil gösterim), OPS-01/DEP-09, DEP-12, ARC-04 (migration yazıldı, uygulanmadı), DEP-05 (CI), ARC-14, TST-05/06/09, ARC-07/08.
