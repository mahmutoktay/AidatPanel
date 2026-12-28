# İlerleme

> Her oturumda otomatik okunur (CLAUDE.md içinden). Kısa tut: 80 satırı geçerse eski günlük kayıtlarını `docs/progress-arsiv.md`'ye taşı.

**Son güncelleme:** 2026-12-28 · **Dal:** `main` (tek dal; birleşmiş/eskimiş 7 dal silindi)

## Şu an

**2026-12-16 gece oturumu (0.6.15):** Kullanıcı bu oturuma özel push/merge/deploy/`ssh contabo` yetkisi verdi ve soru sorulmamasını istedi (kök CLAUDE.md kuralı değişmedi). Yapılanlar: mobil arayüz düzeltmeleri (UX-20..41), hata mesajları (ERR-01..35), admin çoklu yönetici + istatistik + yeniden tasarım (ADM-01..06), dokümanlar, 0.6.15 sürüm notları (`docs/surum-notlari/0.6.15.md`). Verifier: ADM-02/04, UX, ERR kabul; ADM-01/03 kısmi → NEW-1..6 düzeltildi (4c1da3f). Kontroller: backend 374/374, admin panel 64/64, mobil analyze 0 hata + 63/63. Gerçek backend + QA DB'ye karşı admin panel uçtan uca (giriş, zorunlu TOTP, 15 sayfa, davet, rol kısıtı) geçti; emülatörde yönetici akışı açık/koyu, 1.0/1.3× yazı ölçeğinde gezildi.

**Deploy (2026-12-16 ~07:30 UTC, `main` 4aac485):** önce `pg_dump` yedeği (`/root/aidatpanel-db-yedek/pre-0.6.15-*.dump`), mükerrer raporu 0/0, migration'lar `20261216120000_unique_due_and_payment` + `20261217010000_admin_team_security` uygulandı. API (`aidapanel-api`) yeniden başladı, `/health` OK, mobil giriş + bina listesi canlıda çalışıyor. Admin panel deploy öncesi **kapalıydı (502, PM2'de süreç yoktu)**; yeniden başlatıldı, `pm2-aidatpanel-admin` açılış servisi kuruldu, panel `.env`'ye `NODE_ENV=production` eklendi (çerezler `Secure`). API `.env`'ye `LEGACY_PUBLIC_UPLOADS=true`, `TICKET_RESTRICTION_JOB_ENABLED=true` eklendi. Web (`hesap-silme.html` dahil) yayında, `.well-known` korunur. Geri dönüş kopyaları: `.env.bak-pre-0615` (API ve panel), `/root/admin-pre-0615`, `/root/web-pre-0615`.

**Yapılamayanlar:** İmzalı AAB/APK üretilemedi: `mobile/android/key.properties` bu makinede yok. Ayrıca makinede donanım kararsızlığı var (aşağıda). UX-40/41 düzeltmeleri testten geçti ama cihazda görülmedi (yeniden derleme durduruldu).

## ⚠️ Donanım uyarısı (önce bunu oku)

Aynı zip dosyası (resmî SHA-256 ile birebir) her açılışta farklı yerlerde CRC hatası veriyor; Gradle dağıtımı ve indirilen jar'lar rastgele bozuluyor; 08:29–08:34 arasında `/home` btrfs'te bir dizin girdisi bozuldu (`BTRFS warning ... gets something invalid in DIR_ITEM`, `ls` → "Veri ağacı temizlenmek ister"). Diskte sağlama hatası yok; bozulma yazılmadan önce bellekte oluyor. Büyük olasılıkla RAM/XMP ya da işlemci hız aşırtma kararsızlığı. Git deposu `git fsck --full` ile temiz.

## Sıradaki işler

1. Donanım: memtest86+ (en az 1 tam tur), BIOS'ta XMP/EXPO ve hız aşırtmayı kapatıp tekrar dene; sonra `sudo btrfs scrub start -B /home` ve canlı USB'den `btrfs check --readonly`. Düzelmeden sürüm derlemesi alma.
2. 0.6.15 AAB + APK: `key.properties`'i geri koy, `flutter clean && flutter build appbundle --release && flutter build apk --release` (Flutter 3.47.9, JDK 21). Sürüm `0.6.15+2000000027`, notlar `docs/surum-notlari/0.6.15.md`. Çıktıyı `apksigner verify` ile doğrula.
3. Verifier açıkları: NEW-8 (ortak IP yüzünden ekip kilidi, `ADMIN_ALLOWED_IPS` davet/refresh'te yok) SEC-12 ile; admin middleware/route izin testleri (TST); TOTP son sayacı kalıcı değil (şema değişikliği gerekir).
4. Önceki liste: SEC-10/SEC-12 (nginx topolojisi), ARC-05 (bölen kuralı bekleniyor), DEP-02, DEP-01 kalanı, ARC-12/13/17/19, TST-04/08/10/11, SEC-24, DOC-02, DEP-08/13, DEP-16, ERR-36 (backend hata kodu alanı), UX-39.

## Onay bekleyenler (köklü değişiklikler)

| ID | Durum |
|---|---|
| ADM-01 (rol/TOTP/oturum, migration `20261217010000`) | kullanıcı onayladı, uygulandı (DECISIONS #7) |
| ARC-21 backend, SEC-10/12, DEP-01 kalanı | onaylandı, uygulanmadı |
| ARC-05 | onaylandı, **kural bekleniyor** |
| ERR-36 (API'ye hata kodu alanı) | sorulmadı |
| SEC-09, SEC-15 | onaylanmadı |
| ARC-09/10/20/24/25, DEP-06/10/11/14, OPS-06 | sorulmadı, bekliyor |

## Senin yapman gerekenler

- [ ] **SEC-26 sır yenileme (öncelikli):** keystore + anahtar şifresi, `JWT_SECRET`, `REFRESH_TOKEN_SECRET`, veritabanı şifresi, RevenueCat webhook sırrı. JWT sırları değişince herkes yeniden giriş yapar.
- [ ] **SEC-26 GitHub:** GitHub Support'tan silinen dalın önbellekteki commit'lerinin temizlenmesini iste.
- [ ] **Donanım** (yukarıda). Bozuk geçici dizinler silinebilir (düzeldikten sonra): `~/.local/share/aidatpanel-gradle` (tamamı) ve `~/.gradle/wrapper/dists/gradle-8.14-all` (bozuk jar'lar var; Gradle yeniden indirir).
- [ ] **Flutter genel ayarı:** derleme için `flutter config --jdk-dir=~/.local/jdk-21` yazıldı (önceden Android Studio JBR/Java 25 seçiliyordu ve Gradle 8.14 ile çalışmıyordu). Geri almak: `flutter config --jdk-dir=`.
- [ ] **AAB/APK 0.6.15** (Sıradaki işler 2) ve isteğe bağlı Play dahili test yüklemesi.
- [ ] **Canlı `NODE_ENV=development`:** API üretimde development modunda çalışıyor (hız sınırları gevşek, SEC-16/IP allowlist kontrolleri kapalı, hata ayrıntısı açık). `production` yapmak davranışı geniş çapta değiştirir; ben değiştirmedim. Karar verip `.env`'de düzelt, `pm2 restart aidapanel-api`.
- [ ] **Süper Admin ilk giriş:** panel iki adımlı doğrulama kurulumuna yönlendirir; 10 kurtarma kodunu sakla. Ekibi **Ekip → Davet** ile ekle (bağlantı panelde bir kez görünür, 72 saat).
- [ ] **QA veritabanı:** VPS'te `aidatpanel_qa` DB ve aynı adlı rol (test verisi + 3 QA Süper Admin). İşin bitince: `sudo -u postgres dropdb aidatpanel_qa && sudo -u postgres dropuser aidatpanel_qa`.
- [ ] **Deploy kontrolü:** admin panele gir, iki adımlı doğrulamayı kur. Sorun yoksa birkaç gün sonra `/root/*-pre-0615`, `.env.bak-pre-0615` ve eski dump'ları temizle.
- [ ] **SEC-06 geçişi:** `LEGACY_PUBLIC_UPLOADS=true` eklendi; yeni AAB yaygınlaşınca kaldır. nginx'te `/uploads/` için ayrı `location` varsa kapat.
- [ ] **Cihaz testi:** UX-40/41 (₺ başta, talep kartında "Daire N", 1.3× hızlı işlem kutusu, sekme etiketleri), DEP-03 (reCAPTCHA), ARC-07 ekranları.
- [ ] **OPS-02/03/04:** assetlinks SHA-256, Firebase SHA + Play Integrity, Veri güvenliği "silme talebi = Evet".
- [ ] **TST-04:** Her banka için 1–2 anonimleştirilmiş dekont metni.

## Varsayımlar

- Bu oturum: SUPPORT rolü mevcut davranışı korur (abonelik tanımlama + promosyon), toplu bildirim ve CSV yalnız OPERATIONS ve üstü. Koyu temada mobil eylem rengi #C2410C. Admin panelde açık temada birincil düğme lacivert, turuncu yalnız dikkat sayıları.
- Kilitli admin hesabı da genel 401 mesajını alır (hesap varlığı sızmasın); mesaj kilit kuralını söyler.
- Debug derlemede `key.properties` zorunluluğu kaldırıldı; release'te aynen duruyor (ee42fea).
- Sakin girişi dokümanlarda Firebase Phone Auth olarak kalır; DOC-01 e-posta/şifre yönünde düzeltilmez (kullanıcı talimatı).
- ARC-01 tolerans yalnızca dekont önerisinde; ARC-03 eşzamanlı ikinci işlem 409; SEC-08 `/auth/otp/send` IP başına 10/saat.
- SEC-07: dekont dosyası ve talep metni silinmez (yönetim kaydı); tam silme istenirse söylenmeli.
- UX-03: tüm `fontSize` 9–13 → 14 (taşma riski cihazda kontrol edilmeli).

## Oturum günlüğü

### 2026-12-28
- SEC-26: sır içeren eski dal ve artık kullanılmayan diğer dallar uzaktan/yerelden silindi (silmeden önce repo dışına yerel yedek alındı); `.gitignore` genişletildi, CI tetikleyicilerinden `mobile/app` çıkarıldı.

### 2026-12-16 (gece)
- Commitler: eec2434 (ADM-01), c1f6382/3f1840b (ADM-02), mobil 731ca22..b752bd6 (UX-20..38), hata mesajları bd6fd31..4c4f85b (ERR), 0ccb499/4aa9b2b (ADM-03), 8a9ec2c (ADM-04, E2E'de bulundu), 4c1da3f (ADM-06 = verifier NEW-1..6), 56a8ca0 (UX-40), 497b735 (UX-41).
- Admin panel E2E (yerel backend + QA DB): hatalı şifre, zorunlu TOTP kurulumu, 10 kurtarma kodu, 15 sayfa, davet → Destek rolü (Ekip menüsü yok, Yedekler 403).
- Ekran kontrolü: admin panel Firefox headless (açık/koyu, 1440/420); mobil emülatörde yönetici akışı.
- Merge + push: `main` 4aac485 (dal `claude/denetim-20261211` da push edildi). Deploy: API + migration, admin panel (PM2 açılış servisi, `NODE_ENV=production`), web. Emülatör kapatıldı, yerel süreçler durduruldu.
- Durduruldu: Android derlemesi (donanım kaynaklı dosya sistemi bozulması riski), imzalı AAB/APK (`key.properties` yok).
