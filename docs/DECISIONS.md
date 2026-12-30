# Kararlar

> Kısa karar kayıtları (ADR). En yeni en üstte. Bir karar değişirse eskisini silme, "Yerini aldı: #N" ekle.

## #9: İstemci IP'si zinciri ve kişi başına limitler (2026-12-30)

- **Tarih:** 2026-12-30
- **Durum:** kabul edildi (SEC-10/SEC-12 onayı #5; canlıya alma yetkisi kullanıcıdan, yalnız bu iş için)
- **Bağlam:** API admin panelden gelen herkesi panel sunucusunun IP'siyle görüyordu: 5 hatalı giriş tüm ekibi kilitliyor, oturum listesi yanlış IP gösteriyordu. Genel limit kimlik doğrulamadan önce çalıştığı için hep IP'ye göre sayıyordu.
- **Karar:**
  - API ve panel yalnız aynı makineden gelen `X-Forwarded-For`'a güvenir (`trust proxy: loopback`) ve üretimde 127.0.0.1 dinler. Panel istemci IP'sini API'ye iletir. Ayrı bir paylaşılan sır eklenmedi.
  - Cloudflare yalnız `admin` için kullanılıyor; gerçek IP nginx'te `CF-Connecting-IP` ile, yalnız Cloudflare aralıklarından alınır.
  - Genel limit, imzası geçerli belirteçte kişiye göre sayar; veritabanına gidilmez.
  - Admin girişi IP + hesap başına 5, IP başına toplam 30; yenileme ayrı sayılır.
- **Sonuçlar:** Cloudflare aralıkları değişirse `admin` vhost'u güncellenmeli. Panel başka bir makineye taşınırsa bu güven modeli değişmeli.
- **İlgili:** SEC-10, SEC-12, ADM-05, ADM-07

## #8: Sızan sırlarda sert geçiş (2026-12-29)

- **Tarih:** 2026-12-29
- **Durum:** kabul edildi, uygulandı (kullanıcı onayı; ssh yetkisi yalnız bu iş için)
- **Bağlam:** `JWT_SECRET`, `REFRESH_TOKEN_SECRET`, `DATABASE_URL`, RevenueCat webhook sırrı ve keystore şifreleri eski bir dalda sızdı (SEC-26). `sid` içermeyen sahte access token oturum kontrolünden geçtiği için eski sırrı geçici kabul etmek açığı sürdürürdü.
- **Karar:**
  - Sırlar tek seferde değişir, eski sır hiçbir süre kabul edilmez; herkes yeniden giriş yapar. Yeni AAB beklenmedi.
  - Yenileme `backend/scripts/rotate-secrets.js` ile yapılır: değer yazdırmaz, yedek alır, eski sırrın reddedildiğini çalışan API'ye sorarak doğrular.
  - TOTP şifreleme anahtarı artık ayrı: `ADMIN_TOTP_ENC_KEY`. Sonraki `ADMIN_JWT_SECRET` değişimi kurulu TOTP'leri bozmaz.
  - Canlı API `NODE_ENV=production` ile çalışır. `.env`'deki mevcut sınırlar (`API_RATE_LIMIT_MAX=500`, `OTP_RATE_LIMIT_MAX=40`) korundu.
- **Sonuçlar:** Geri dönüşte sızmış sır geri konmaz, yenisi üretilir. `ADMIN_TOTP_ENC_KEY` kaybolursa TOTP'ler yeniden kurulmalı.
- **İlgili:** SEC-16, SEC-26, SEC-27, UX-42

## #7: Admin panel ekibi, rol modeli ve yeniden tasarım (2026-12-16)

- **Tarih:** 2026-12-16
- **Durum:** kabul edildi (kullanıcı onayı: çoklu admin seçeneklerinin dördü, açık + koyu tema eşit, Prisma migration)
- **Bağlam:** Admin panel tek tip hesapla çalışıyordu (SUPER_ADMIN/SUPPORT, davet yok, 2FA yok, oturum listesi yok) ve görünümü şablon gibiydi. Ekip büyüyünce kimin ne yaptığı ve ne yapabileceği ayrışmalıydı.
- **Karar:**
  - Dört rol: `SUPER_ADMIN`, `OPERATIONS`, `SUPPORT`, `VIEWER`. İzinler kod içinde tek haritada (`adminPermissions.js`), DB'de rol saklanır. SUPPORT mevcut davranışı korur (abonelik tanımlama ve promosyon dahil); toplu bildirim ve CSV OPERATIONS ve üstü.
  - Giriş: e-posta + şifre, ardından TOTP (RFC 6238, `node:crypto`, yeni bağımlılık yok). Süper Admin için zorunlu; kurulmadan panel açılmaz. 10 tek kullanımlık kurtarma kodu.
  - Oturumlar `AdminSession` tablosunda; access token `sid` taşır, refresh her kullanımda döner. Rol/aktiflik değişince oturumlar kapanır. 5 hatalı girişte 15 dk kilit.
  - Ekibe katılım yalnız tek kullanımlık davetle (72 saat). E-posta gönderimi yok; bağlantı panelde bir kez gösterilir.
  - Arayüz EJS + Alpine olarak kaldı (mimari değişmedi); tüm CSS tek token sistemi, CDN'ler yerele alındı.
  - Migration `20261217010000_admin_team_security` yalnız ekleme yapar (geri uyumlu).
- **Sonuçlar:** Canlıda mevcut Süper Admin ilk girişte TOTP kurmak zorunda. `ADMIN_JWT_SECRET` (ve yoksa `ADMIN_TOTP_ENC_KEY`) değişirse TOTP'ler yeniden kurulmalı. Oturum IP'si SEC-12 çözülene kadar panel sunucusunun IP'si.
- **İlgili:** ADM-01..05, SEC-12, SEC-16

## #6: Onaylı köklü işlerin uygulanması (2026-12-16)

- **Tarih:** 2026-12-16
- **Durum:** kabul edildi (DECISIONS #5 onayları kapsamında)
- **Bağlam:** `/iyilestir` oturumunda #5'te onaylanan köklü işlerin bir kısmı uygulandı. Dal merge edilmedi, hiçbir şey push/deploy/migrate edilmedi.
- **Karar:**
  - **SEC-04/05:** `POST /auth/check-identifier` artık `name` döndürmez (`{ exists }`); yeni limiter'lar `/check-identifier`, `/join`, `/invite/validate`, `/rejoin`, `/otp/complete-resident-join` üzerinde. Mobil `name` alanını kullanmıyordu.
  - **SEC-16:** Üretimde `ADMIN_JWT_SECRET` (≥32 karakter, JWT secret'lardan farklı) zorunlu; eksikse API açılmaz. Eski admin token'ları geçersiz olur.
  - **SEC-11:** Admin panelde çift gönderim (double-submit) CSRF; CDN betikleri sürüme sabitlendi + SRI.
  - **ARC-04:** `Due(apartmentId, year, month)` ve `DuePayment(dekontId, dueId)` unique. Migration `20261216120000_unique_due_and_payment` yazıldı, uygulanmadı; mükerrer kayıt varsa kendi kendine durur. Önce `node backend/scripts/report-duplicates.js`.
  - **OPS-01:** Flutter 3.47.9'a sabitlendi (`.fvmrc`, CI). Gradle 8.14/AGP 8.13.2/KGP 2.2.20 bu sürümde kabul ediliyor; AGP 9 yükseltmesi yapılmadı.
  - **DEP-05:** CI Node 24, `engines >=22`.
  - **ARC-07/ARC-08:** Mobilde içerik bildirme ve kısıtlama arayüzü `d2ceebe` öncesi hâline geri getirildi; kısıtlamada gerekçe (`note`) zorunlu, sakine bildirim gider, 403 yanıtı `{reason, expiresAt}` taşır.
  - **ARC-14:** Para matematiği için `backend/src/utils/money.js` (kuruş tamsayı).
- **Sonuçlar:** Deploy öncesi insan adımları PROGRESS.md "Senin yapman gerekenler" içinde. SEC-06/SEC-07/ARC-05/ARC-22 henüz yapılmadı.
- **İlgili:** #5, SEC-04, SEC-05, SEC-11, SEC-16, ARC-04, ARC-07, ARC-08, ARC-14, OPS-01, DEP-05

## #5: Denetimdeki köklü değişiklikler için onaylar

- **Tarih:** 2026-12-11
- **Durum:** kabul edildi
- **Bağlam:** `/proje-denetim` 100 bulgu çıkardı. Köklü olmayan 25 bulgu `claude/denetim-20261211` dalında düzeltildi. Şema, API sözleşmesi, araç zinciri ve iş kuralı değiştirenler kullanıcı onayına sunuldu.
- **Karar:** Onaylananlar: OPS-01, ARC-07 (+ARC-08), SEC-07, SEC-06, ARC-04, ARC-05, ARC-21/ARC-14, ARC-22, SEC-04/SEC-05, SEC-10/SEC-12/SEC-16, DEP-05 ve DEP-01'in kırıcı kalanı. Onaylanmayan: SEC-09/SEC-15. Sorulmayanlar beklemede: ARC-09/10/20/24/25, DEP-06/10/11/14, OPS-06.
- **Sonuçlar:**
  - OPS-01'de varsayılan yol Flutter sürümünü sabitlemek; AGP 9 yükseltmesi ayrıca konuşulur.
  - ARC-05'te bölen kuralı (tüm daireler mi, sakinli daireler mi) uygulamadan önce kullanıcıya sorulacak.
  - ARC-04 migration'ı yazılmadan önce mevcut mükerrer kayıtlar raporlanacak. Migration'ı sunucuda bir insan uygulayacak.
  - API sözleşmesi değişikliklerinde (ARC-21, SEC-04, SEC-06) mobil ve backend aynı sürümde çıkmalı.
- **İlgili:** docs/AUDIT.md, PROGRESS.md

## #4: Sakin kimlik doğrulaması kodda Firebase Phone Auth olarak kalıyor (bağlam notu düzeltildi)

- **Tarih:** 2026-12-11
- **Durum:** kabul edildi (kullanıcı teyidi bekleniyor)
- **Bağlam:** Denetim isteğindeki bağlam notu "Firebase Phone Auth'tan Firebase e-posta/şifre girişine geçildi" diyordu. Kodda ve hiçbir uzak dalda `signInWithEmailAndPassword` yok. Sakin doğrulaması `verifyPhoneNumber` → `POST /auth/firebase-phone` ile yapılıyor; yöneticiler backend'in kendi e-posta/telefon + şifre girişini kullanıyor.
- **Karar:** Dokümanlar (CONTEXT.md, ARCHITECTURE.md, CLAUDE.md) kodun gerçek durumunu anlatıyor. Bir sağlayıcı geçişi (ör. Spark planında SMS kotası nedeniyle) köklü değişikliktir ve ayrı onayla yapılır.
- **Sonuçlar:** Geçiş planlanıyorsa SEC-04, SEC-05 ve SEC-09 bulguları onunla birlikte ele alınmalı.
- **İlgili:** DOC-01

## #3: Deploy ve konsol işlemlerini yalnızca insan yapar

- **Tarih:** 2026-12-11
- **Durum:** kabul edildi
- **Bağlam:** Eski AGENTS.md §6.2, ilgili klasörde değişiklik olduğunda AI ajanının oturum bitmeden deploy etmesini zorunlu kılıyordu. Kullanıcı bu denetimde sunucuya, canlı veritabanına ve Play Console'a dokunulmamasını istedi.
- **Karar:** Claude deploy script'lerini (`backend/`, `web/`, `adminpanel/` altındaki `scripts/deploy.sh`), `ssh`, `pm2` ve `prisma migrate deploy` komutlarını çalıştırmaz. Gereken adımlar PROGRESS.md "Senin yapman gerekenler" listesine yazılır. `.claude/settings.json` bu komutlar için onay ister.
- **Sonuçlar:** Kod ile sunucu arasında gecikme olabilir. Her oturum sonunda bekleyen deploy listesi kontrol edilmeli.
- **İlgili:** CLAUDE.md "Working agreement"

## #2: Dokümanların yeni yerleri

- **Tarih:** 2026-12-11
- **Durum:** kabul edildi
- **Bağlam:** Kurallar ve referanslar `AGENTS.md`, `resources/AIDATPANEL.md`, kökteki `TASARIM_KURALLARI.md` ve `resources/yol-haritası/` arasında dağınıktı.
- **Karar:**
  - `resources/AIDATPANEL.md` → `docs/API.md` (API, şema ve dağıtım referansı olarak yaşamaya devam ediyor).
  - Tasarım sistemi bölümü `docs/TASARIM_KURALLARI.md` Bölüm 2'ye taşındı.
  - `resources/yol-haritası/` → `docs/yol-haritasi/` (FAZ_DURUMU, APPSTORE_CIKIS ve checklist yaşıyor).
  - `resources/api/` → `docs/api-notlari/`.
  - `resources/` yalnızca görseller ve Play Console dışa aktarımı için kaldı.
  - Faz kapısı kuralı (yalnızca ▶ AKTİF faz; kapanış için `ONAY: Furkan ✅`) korundu ve CLAUDE.md'ye yazıldı.
- **Sonuçlar:** `FAZ_DURUMU.md` faz ve onay defteri olarak kalıyor; `PROGRESS.md` oturum düzeyindeki durumu tutuyor.
- **İlgili:** —

## #1: Cursor'dan Claude Code'a geçiş

- **Tarih:** 2026-12-11
- **Durum:** kabul edildi
- **Bağlam:** Proje Cursor ile, AGENTS.md ve projeye özel md dosyalarıyla geliştirilmişti. Cursor artık kullanılmıyor.
- **Karar:**
  - Geçerli kurallar `CLAUDE.md` (kök, `backend/`, `mobile/`), `CONTEXT.md`, `docs/DECISIONS.md` ve `.claude/rules/mobile-ui.md` altına taşındı.
  - Eski dosyalar (`AGENTS.md`, `cursor-prompt-android-optimizasyon.md`) `docs/arsiv/cursor/` içinde saklanıyor.
  - `TASARIM_KURALLARI.md` doküman olarak `docs/` altına alındı; Cursor kullanım talimatı çıkarıldı.
- **Sonuçlar:** Tek doğruluk kaynağı CLAUDE.md + docs/. Arşivdeki dosyalar güncellenmez. Eski AGENTS.md'deki bazı iddialar koddan farklıydı (freezed/json_serializable pubspec'te yok, sertifika sabitleme varsayılan kapalı, test sayıları); yeni dokümanlar koddan doğrulanarak yazıldı.
- **İlgili:** SEC-24, DEP-12
