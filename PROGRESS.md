# İlerleme

> Her oturumda otomatik okunur (CLAUDE.md içinden). Kısa tut: 80 satırı geçerse eski günlük kayıtlarını `docs/progress-arsiv.md`'ye taşı.

**Son güncelleme:** 2026-12-16 · **Dal:** `claude/denetim-20261211` (merge edilmedi, push yok)

## Şu an

**2026-12-16 gece oturumu (plan: `~/.claude/plans/t-m-proje-kodlar-n-ve-jiggly-possum-*.md`):** kullanıcı bu oturum için push/merge/deploy/ssh yetkisi verdi. Bitti: Aşama 0 (Flutter 3.47.9 `~/src/flutter-3.47.9`, JDK 21 `~/.local/jdk-21`), Aşama 1 denetim, Aşama 2 mobil düzeltmeler (UX-20..38), Aşama 3 çoklu admin backend (eec2434, ADM-01), Aşama 4 istatistik uçları (c1f6382, ADM-02), Aşama 5 admin panel yeniden tasarımı (0ccb499, ADM-03; görsel kontrol sürüyor). Sürüyor: hata mesajları (ERR-xx, alt ajan). Sıradaki: Aşama 6 emülatör testi.

`/iyilestir` ile üç tur yapıldı (üçüncü: ARC-22, SEC-07, SEC-06, verifier kabul): kullanıcı talimatı "sakin girişi dokümanlarda e-posta/şifre olarak yazılmayacak" (DOC-01 bu yönde düzeltilmez). Backend 315/315, mobil 36/36 test geçiyor, `flutter analyze` 0 hata. Birinci tur (SEC-18/ARC-11/SEC-05/SEC-13 dahil 14 bulgu) verifier'dan geçti; ikinci tur (aşağıdaki "2. tur") verifier'dan geçti: 23 bulgudan 17 kabul, 5 kısmi, SEC-11 reddedildi (8 admin formunda CSRF alanı `action` içine düşmüştü) ve düzeltildi (0413df3, `adminpanel/tests/csrf-forms.test.js`); NEW-2..5 küçük kalıntılar da kapandı (1c7c7a8). Karar kaydı: DECISIONS #6. Dal merge ve deploy bekliyor. **Deploy öncesi "Senin yapman gerekenler" ilk üç maddesi şart** (aksi hâlde API açılmaz).

## 2. tur (verifier'a verilen aralık 53958e4..HEAD)

SEC-11, UX-03/05/06/07/08/09/10/11/12/13, ARC-21 (mobil gösterim), OPS-01/DEP-09, DEP-12, ARC-04 (migration yazıldı, uygulanmadı), DEP-05 (CI), ARC-14, TST-05/06/09, ARC-07/08.

## Sıradaki işler

1. **SEC-10/SEC-12** admin limit ve gerçek istemci IP'si: `backend/index.js` `trust proxy` ayarı ile `rateLimitMiddleware.js` anahtarları (nginx topolojisini öğrenmeden yapma; kullanıcıya sor). Ardından ARC-21 backend JSON para sözleşmesi, DEP-01 kalanı.
2. **ARC-05:** kullanıcıdan bölen kuralı bekleniyor (tüm daireler mi, sakinli daireler mi?). `splitMoney` hazır.
3. DEP-02 (sharp/file-type; yükleme smoke testi şart), DEP-01 kalanı (zod 4/uuid/file-type).
4. Köklü olmayan açıklar: ARC-12/13/17/19, TST-04 (banka örnekleri), TST-08/10/11, SEC-24, DOC-02, DEP-08/13.
5. DEP-16: `.gitattributes` satır sonu politikası (CRLF koruma kuralıyla çelişir, tercihini söyle).
6. UX kalanı: cihazda görsel kontrol (14sp, 48dp, tooltip, ARC-07 ekranları).

## Onay bekleyenler (köklü değişiklikler)

Kararlar 2026-12-11 (DECISIONS #5). Uygulananlar DECISIONS #6'da.

| ID | Durum |
|---|---|
| OPS-01, ARC-07/08, ARC-04, ARC-14, SEC-04/05, SEC-11, SEC-16, DEP-05 | uygulandı (bkz. #6; ARC-14/DEP-05 kısmen) |
| SEC-07, ARC-22, SEC-06 | uygulandı (2026-12-16) |
| ARC-21 backend, SEC-10/12, DEP-01 kalanı | onaylandı, uygulanmadı |
| ARC-05 | onaylandı, **kural bekleniyor** |
| SEC-09, SEC-15 | onaylanmadı (şimdilik yok) |
| ARC-09/10/20/24/25, DEP-06/10/11/14, OPS-06 | sorulmadı, bekliyor |

## Senin yapman gerekenler

- [ ] **ÖNCE (deploy öncesi):** VPS `.env`'ye `ADMIN_JWT_SECRET` (≥32 karakter, `JWT_SECRET`/`REFRESH_TOKEN_SECRET`'tan farklı) ekle; JWT/REFRESH secret'lar ≥16 karakter olmalı. Yoksa API açılmaz (SEC-16). Admin panel oturumları düşer, yeniden giriş gerekir.
- [ ] **Migration (ARC-04):** `node backend/scripts/report-duplicates.js` (salt okunur) mükerrer göstermiyorsa `npx prisma migrate deploy` (`20261216120000_unique_due_and_payment`). Mükerrer varsa migration bilerek durur.
- [ ] **Sistem Node'u:** bu oturumda `node` çalışıyor (v26); yine de `pacman -Syu` ile sürümleri eşitle. **VPS Node 24'e yükseltilmeli** (DEP-05, `engines >=22`).
- [ ] **Web (SEC-07):** `web/hesap-silme.html` metni güncellendi; yayına almak için `bash web/scripts/deploy.sh`. Canlıda hesap silmede Firebase kullanıcısı da silinir; servis hesabının `Firebase Authentication Admin` yetkisi olmalı (yoksa yalnızca log düşer).
- [ ] **SEC-06 geçişi:** Yeni backend avatar/talep eki için statik `/uploads/*` yolunu kapatır; kurulu eski mobil sürümler bu görselleri göremez. Yeni AAB yaygınlaşana kadar VPS `.env`'ye `LEGACY_PUBLIC_UPLOADS=true` koy, sonra kaldır. nginx'te `/uploads/` için ayrı bir `location`/alias varsa onu da kapat (kontrol et).
- [ ] **Merge:** `claude/denetim-20261211` dalını incele ve merge et (push/merge Claude yapmaz).
- [ ] **Deploy (merge sonrası):** `bash backend/scripts/deploy.sh` ve `bash adminpanel/scripts/deploy.sh`. Admin panel HTTP üzerinden sunuluyorsa `ADMIN_COOKIE_SECURE=false` (SEC-11).
- [ ] **PM2:** tek süreç (fork) olduğunu doğrula (dekont kuyruk kurtarma ARC-15 buna dayanır); `pm2 restart aidapanel-api --kill-timeout 10000 && pm2 save` (ARC-16).
- [ ] **İsteğe bağlı env:** `SMS_IP_RATE_LIMIT_MAX`, `IDENTIFIER_RATE_LIMIT_MAX`, `INVITE_ATTEMPT_RATE_LIMIT_MAX`, `ADMIN_BACKUP_RETENTION_DAYS`.
- [ ] **OPS-05:** VPS `.env`: `DUE_AUTO_GENERATE_ENABLED=true`, `TICKET_RESTRICTION_JOB_ENABLED=true`; `AIDATPANEL_E2E` tanımsız olmalı.
- [ ] **AAB (OPS-01):** Flutter 3.47.9 (fvm) ile derle; önce `flutter pub get` çalıştırıp elle budanan `pubspec.lock`'u doğrula (DEP-12).
- [ ] **OPS-02:** Play Console → App signing SHA-256'yı `web/.well-known/assetlinks.json`'a ekle → `bash web/scripts/deploy.sh --include-well-known`.
- [ ] **OPS-03:** Upload ve app-signing SHA-1/256'yı Firebase Android uygulamasına ekle; Play Integrity API'yi aç; yeni `google-services.json`.
- [ ] **OPS-04:** Play Console → Veri güvenliği → "Kullanıcılar veri silme talep edebilir" = Evet.
- [ ] **DEP-04:** VPS'te `node -v && npm -v`; npm 12 ise install script onayı (prisma, @prisma/engines, sharp).
- [ ] **seed-admin:** `ADMIN_SEED_PASSWORD` (≥12 karakter) zorunlu. Canlı SUPER_ADMIN eski varsayılan parolayla oluşturulduysa parolayı değiştir.
- [ ] **Cihaz testi:** DEP-03 (reCAPTCHA), UX-02/03 (14sp), UX-07/08 (tooltip, 48dp), ARC-07 (bildir/kısıtla/banner ekranları).
- [ ] **TST-04:** Her banka için 1–2 anonimleştirilmiş dekont metni.

## Varsayımlar

- "Sunucuya dokunma" talimatı nedeniyle eski "değişiklik varsa deploy zorunlu" kuralı kaldırıldı (DECISIONS #3).
- `resources/AIDATPANEL.md` arşive gitmedi, `docs/API.md` olarak yaşıyor (DECISIONS #2).
- Sakin girişi dokümanlarda Firebase Phone Auth olarak kalır; DOC-01 e-posta/şifre yönünde düzeltilmez (kullanıcı talimatı, 2026-12-16).
- ARC-01 tolerans yalnızca dekont önerisinde; ARC-03 eşzamanlı ikinci işlem 409; SEC-08 `/auth/otp/send` IP başına 10/saat.
- SEC-23: bayat dekont dosyası GET'te 404; temizlik yeniden yüklemede.
- SEC-18: pg_dump şifreleme yapılmadı (yalnız parola argv'den çıktı, dosya izinleri, saklama süresi). ARC-11: yalnız binlik nokta düzeltildi.
- ARC-04: migration yazıldı, hiçbir DB'ye uygulanmadı. OPS-01: AGP 9 yükseltmesi yapılmadı, Flutter 3.47.9'a sabitlendi.
- ARC-07: `d2ceebe` öncesi arayüz geri alındı; dosya seçici (`filePick`) çevirileri korundu.
- SEC-07: dekont dosyası ve talep metni silinmez (yönetim kaydı; `hesap-silme.html` bunu zaten belirtiyor). Bu, sizin hukuki tercihinize bağlı; tam silme isterseniz söyleyin.
- UX-03: tüm `fontSize` 9–13 → 14 (taşma riski cihazda kontrol edilmeli).

## Oturum günlüğü

### 2026-12-16
- Üçüncü tur verifier: ARC-22/SEC-07 kabul, SEC-06 kısmi → d380626 ile kapandı (hesap silmede `force_logout`, çıkışta `AuthImageCache.clear()`). Açık not: testler gerçek `backend/uploads/*` dizinine geçici dosya yazıyor (NEW-4, düşük).
- SEC-06 (6b0852d): `GET /me/avatars/:filename`, `GET /tickets/:id/attachment`; statik /uploads kapalı (`LEGACY_PUBLIC_UPLOADS` geçiş anahtarı); mobil `AuthNetworkImage`. `cached_network_image` bağımlılığı artık kullanılmıyor, `pubspec` temizliği Flutter 3.47.9 ile `pub get` sonrası yapılacak.
- ARC-22 (4b03f7d): bina silince dekont/makbuz/talep ekleri commit sonrası diskten silinir. SEC-07: ortak `accountAnonymizationService` (avatar, firebaseUid + Firebase kullanıcısı, oturum/bildirim, talep eki, dekont ham metni/gönderen IBAN, Due ad kopyası); dekont dosyaları ve talep metinleri anonim kayıt olarak kalır.
- Birinci tur (8606be0..53958e4): SEC-19/21/25/13/16/04/05/18, ARC-18/15/23/06/11, TST-07 → verifier kabul (SEC-18/ARC-11/SEC-05/SEC-13 kısmi); takip düzeltmeleri 49de866.
- İkinci tur: SEC-11, ARC-04, DEP-05, OPS-01/DEP-09, DEP-12, UX-03/05..13, ARC-21 (gösterim), ARC-14, TST-05/06/09, ARC-07/08.
- Verifier ikinci tur: SEC-11 regresyonu + UX-07/UX-03/UX-12/ARC-08 kalıntıları düzeltildi. Açık not: ARC-07 ekranlarında `apartment_details_sheet` kısıt yüklenirken Düzenle/Sakini çıkar düğmeleri no-op (özgün davranış), `profile_details_screen` temizle düğmesi 48dp (cihazda bak).
- Eski günlük `docs/progress-arsiv.md`'ye taşındı.
