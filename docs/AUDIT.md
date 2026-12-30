# Denetim Raporu

**Tarih:** 2026-12-11 · **Kapsam:** backend/, mobile/, adminpanel/, web/ · **Dal:** `claude/denetim-20261211`

## Özet

| Önem | Toplam | Çözüldü | Onay bekliyor | Açık |
|---|---|---|---|---|
| P0 | 3 | 3 | 0 | 0 |
| P1 | 25 | 12 | 8 | 5 |
| P2 | 57 | 8 | 17 | 32 |
| P3 | 15 | 2 | 3 | 10 |

> 2026-12-16 ek denetimi (UI/UX, hata mesajları, admin panel) en altta ayrı bölümdedir; yukarıdaki sayılar yalnız 2026-12-11 bulgularını kapsar.

> Güncelleme: 2026-12-11, `claude/denetim-20261211` dalındaki düzeltmelerden sonra. "Çözüldü" kısmen düzeltilenleri de içerir (DEP-01). Doğrulama sırasında 2 yeni bulgu eklendi (ARC-26, DEP-16).

**Genel değerlendirme:** Çekirdek yetkilendirme büyük ölçüde sağlam. Yönetici→bina/site/gider sahipliği `utils/access.js` ile kontrol ediliyor, dekont dosyaları kimlik doğrulamalı, para alanları DB'de `Decimal`. En büyük riskler dört alanda toplanıyor:
- **Para hesap kuralları:** %5 tolerans eksik ödemeyi "ödendi" sayıyor; mobilde "1.250" 1,25 TL okunuyor; onaylarda yarış koşulu var; gider paylaşımında kuruş artığı kayboluyor.
- **Admin paneli:** XSS ve şifre özeti sızıntısı.
- **Mağaza/UGC politikası:** Kısıtlama ve şikayet arayüzü mobilde yok.
- **Android araç zinciri:** Yerel Flutter 3.50 ile uyumsuz.

Önerilen sıra: önce P0 ve köklü olmayan P1'ler (bu dalda), ardından onay bekleyen şema/sözleşme değişiklikleri.

**Başlangıç durumu:**
- Backend `npm test` 137 testin 134'ünü geçti; 3 hata test altyapısından kaynaklanıyor (TST-01).
- `npx prisma validate` OK.
- Mobil `flutter analyze` 0 hata / 0 uyarı, 257 info verdi ve info'lar yüzünden exit 1 döndü (TST-02).
- Mobil `flutter test` 22/22 geçti.
- Android build denenmedi: sistemde Java yok ve Flutter 3.50 sürüm kontrolü var (OPS-01).

## Önem ölçeği

- **P0**: Veri kaybı/sızıntısı, para hatası veya güvenlik açığı riski. Hemen.
- **P1**: Normal kullanımda hata/kesinti yaratır veya yayını engeller.
- **P2**: Bakımı zorlaştıran, hataları gizleyen borç.
- **P3**: İyileştirme.

**Köklü: evet** olan bulgular kullanıcı onayı olmadan uygulanmaz.

## Hızlı kazanımlar

SEC-01, ARC-01, ARC-02, SEC-02, SEC-03, SEC-08, ARC-03, TST-01, TST-02, DEP-03, DEP-01, DEP-07, UX-01, UX-04, SEC-14, SEC-17, SEC-19, SEC-20, SEC-22, SEC-23, ARC-11, ARC-15, ARC-16, ARC-18, DOC-03, DEP-15

## Bulgular — P0 ve P1 (ayrıntılı)

### SEC-01 — Admin panelde kayıtlı ve yansıtılan XSS (`<%- JSON.stringify %>` script içinde)
- **Önem:** P0
- **Alan:** Güvenlik
- **Konum:** `adminpanel/src/views/partials/explorer-body.ejs:144-146`, `adminpanel/src/routes/explorerRoutes.js:18`; aynı kalıp `dashboard-body.ejs`, `analytics-body.ejs`, `dekonts-body.ejs`, `ops-dekonts-body.ejs`
- **Sorun:** `?focus=` sorgu değeri ve yönetici adları `<script>` içine `JSON.stringify` ile kaçışsız basılıyor. `JSON.stringify`, `</script>` dizisini kaçırmıyor. Herkese açık `/auth/register` 50 karakterlik serbest ad kabul ediyor, bu yüzden kayıtlı XSS de mümkün. CSP `unsafe-inline` izin veriyor.
- **Neden önemli:** Kimliği doğrulanmamış bir saldırgan admin oturumunu ele geçirebilir. SUPER_ADMIN ise yedek indirme ile tüm KVKK verisine ulaşır.
- **Öneri:** Script içi JSON'da `<`, `>`, `&`, U+2028/2029 karakterlerini `\uXXXX` ile kaçıran bir yardımcı kullanmak; `focus` değerini doğrulamak; ileride CSP nonce.
- **Efor:** S · **Köklü:** hayır · **Durum:** düzeltildi (68ccddb)

### ARC-01 — %5 göreli tolerans eksik ödenmiş aidatı "ÖDENDİ" yapıyor
- **Önem:** P0
- **Alan:** Mimari (para)
- **Konum:** `backend/src/utils/duePaymentTotals.js:3,27-31`, `backend/src/services/dekontPaymentService.js:140-145,179-185`, `backend/src/utils/dueStatus.js:73-81`
- **Sorun:** `isDueFullyPaid`, eşleştirme için kullanılan `withinAmountTolerance` fonksiyonunu (%5) ödeme tamamlanma kararında da kullanıyor. 1000 TL aidata 950 TL onaylanınca aidat PAID oluyor. `serializeDueForApi` ise PAID kayıtta `paidAmount`'u aidat tutarına eşitleyip eksiği gizliyor.
- **Neden önemli:** 50 TL borç sessizce siliniyor; rapor ve listeler eksiği göstermiyor.
- **Öneri:** `isDueFullyPaid` yalnızca kalan ≤ 0,01 kontrolü yapsın; tolerans yalnızca eşleşme önerisinde kalsın. Maskelemenin kaldırılması ve eski kayıtların düzeltilmesi ayrı iş (ARC-21).
- **Efor:** S · **Köklü:** hayır · **Durum:** düzeltildi (ae2abd8)

### ARC-02 — Mobilde tutar ayrıştırma: "1.250" 1,25 TL olarak kaydediliyor
- **Önem:** P0
- **Alan:** Mimari (para)
- **Konum:** `mobile/lib/features/dues/presentation/utils/dues_amount_update_flow.dart:59-67`, `mobile/lib/features/dues/presentation/widgets/dues_quick_amount_card.dart:127`, `mobile/lib/core/utils/input_validators.dart:150-169`, `mobile/lib/features/dekont/presentation/screens/dekont_detail_screen.dart:420-483`, `mobile/lib/features/subscription/presentation/screens/subscription_screen.dart:1175-1192`
- **Sorun:** Alan nokta ve virgüle izin veriyor, değer ise `replaceAll(',', '.')` + `double.tryParse` ile okunuyor. Türkçe binlik yazımı "1.250" 1,25 olarak okunuyor; "1.250,50" ise null dönüyor. Aynı mantık 4 yerde kopya ve testsiz.
- **Neden önemli:** Yönetici aidatı 1000 kat düşük kaydedebilir (50+ yaş kullanıcılar binlik ayraç yazar).
- **Öneri:** Testleri olan tek bir `AppMoneyParser.tryParse` yazıp tüm girişlerde kullanmak.
- **Efor:** M · **Köklü:** hayır · **Durum:** düzeltildi (039e33e, e436a54). Not: `InputValidators.validateAmount` hiçbir yerde çağrılmıyor; bina/site aylık aidat alanları `digitsOnly` olduğu için güvenli ama ondalık girilemiyor

### SEC-02 — Admin `GET /admin/users/:id` tüm User satırını döndürüyor (passwordHash dahil)
- **Önem:** P1 · **Alan:** Güvenlik
- **Konum:** `backend/src/services/admin/adminUserService.js:76-111`
- **Sorun:** `include` var ama `select` yok. Yanıtta `passwordHash`, `fcmToken`, `firebaseUid` ve `refreshTokenVersion` dönüyor.
- **Neden önemli:** Her admin rolü bcrypt özetlerini görüyor; SEC-01 ile birleşince sızıntı mümkün.
- **Öneri:** Hassas alanları yanıttan çıkarmak.
- **Efor:** S · **Köklü:** hayır · **Durum:** düzeltildi (76a583e)

### SEC-03 — Daire silmede IDOR
- **Önem:** P1 · **Alan:** Güvenlik
- **Konum:** `backend/src/services/apartmentService.js:133-144`
- **Sorun:** Bina sahipliği doğrulanıyor ama silinen dairenin o binaya ait olduğu doğrulanmıyor. `DELETE /buildings/:kendi/apartments/:baskasi` çağrısı başkasının dairesini siler.
- **Neden önemli:** Başka bir yöneticinin verisi silinebilir (UUID tahmini ve FK kısıtı riski azaltıyor).
- **Öneri:** Silmeyi `deleteMany({ where: { id, buildingId } })` ile yapmak; sayı 0 ise 404 dönmek.
- **Efor:** S · **Köklü:** hayır · **Durum:** düzeltildi (f844ab2)

### SEC-04 — `/auth/check-identifier` hesap varlığını ve adı sızdırıyor, limit fiilen yok
- **Önem:** P1 · **Alan:** Güvenlik
- **Konum:** `backend/src/services/authService.js:124-215`, `backend/src/middlewares/rateLimitMiddleware.js:56-69`, `backend/src/services/otpService.js:172,581`
- **Sorun:**
  - Herkese açık uç `{exists, name}` döndürüyor.
  - `authLimiter` başarılı istekleri saymıyor ve anahtarı numara bazlı.
  - OTP 404 mesajları da hesap varlığını ayırt ettiriyor.
- **Neden önemli:** Telefon numarası taranarak kayıtlı kişilerin adları öğrenilebilir (KVKK).
- **Öneri:** `name` alanını kaldırmak, IP bazlı ve başarılıları da sayan bir limit koymak. Mobil sözleşme değişir.
- **Efor:** M · **Köklü:** evet · **Durum:** düzeltildi (5e1ae9d; `exists` hâlâ dönüyor, OTP 404 mesajları değişmedi)

### SEC-05 — Davet kodu kaba kuvvete açık, `/auth/join` telefon doğrulamasını atlıyor
- **Önem:** P1 · **Alan:** Güvenlik
- **Konum:** `backend/src/services/authService.js:470`, `backend/src/utils/authRateLimitKey.js:67-71`, `backend/src/controllers/inviteCodeController.js:11-12`
- **Sorun:**
  - Kod yaklaşık 28 bit ve 7 gün geçerli.
  - `/auth/join` yalnızca e-posta + şifre ile sakin hesabı açıyor.
  - Limit anahtarı saldırganın seçtiği e-postaya bağlı olduğu için her denemede kolayca aşılıyor.
- **Neden önemli:** Davet kodu tahmin edilerek bir dairenin sakin hesabı ele geçirilebilir.
- **Öneri:** `/auth/join`'i kaldırmak ya da Firebase telefon doğrulamasını zorunlu kılmak; kod entropisini artırmak; IP bazlı limit eklemek.
- **Efor:** M · **Köklü:** evet · **Durum:** kısmen düzeltildi (5e1ae9d; IP limiti eklendi, kod entropisi ve /auth/join doğrulaması değişmedi)

### SEC-06 — Avatar ve talep ekleri kimlik doğrulamasız statik dosya
- **Önem:** P1 · **Alan:** Güvenlik
- **Konum:** `backend/index.js:99-100`, `backend/src/services/ticketService.js:106,415`, `backend/src/services/me/profilePictureService.js:55`
- **Sorun:** `/uploads/avatars` ve `/uploads/tickets` dizinleri `express.static` ile sunuluyor; dosya adı tahmin edilebilir (`ticket-<id>-<ms>.jpg`).
- **Neden önemli:** Ev içi fotoğraflar ve profil fotoğrafları URL'yi bilen herkese açık.
- **Öneri:** Statik yolları kaldırıp sahiplik kontrollü uçlar açmak; mobilin dosyaları Authorization başlığıyla indirmesi.
- **Efor:** M · **Köklü:** evet (API + mobil) · **Durum:** çözüldü (6b0852d, d380626; verifier kabul; LEGACY_PUBLIC_UPLOADS geçiş anahtarı, cihazda görsel kontrol gerekir)

### SEC-07 — Hesap silme, `hesap-silme.html` ve KVKK beyanını karşılamıyor
- **Önem:** P1 · **Alan:** Güvenlik
- **Konum:** `backend/src/services/me/accountService.js:26-45`, `backend/src/services/admin/adminUserService.js:156-175`, `backend/src/services/buildingService.js:275-388`, `web/hesap-silme.html:64-74`
- **Sorun:** Silmede yalnızca ad, e-posta, telefon ve FCM maskeleniyor. Şunlar kalıyor:
  - Avatar dosyası.
  - `firebaseUid` ve Firebase kullanıcısı.
  - Oturum satırları.
  - Dekont `rawText`/`parsedJson`.
  - `residentNameSnapshot`.
  - Talep ekleri.

  Bina silindiğinde diskteki dosyalar da kalıyor.
- **Neden önemli:** Yayınlanmış silme beyanı koddan farklı (Play Data Safety ve KVKK riski).
- **Öneri:** Tam anonimleştirme + dosya temizliği + Firebase `deleteUser`; ya da beyanı gerçeğe uydurmak.
- **Efor:** L · **Köklü:** evet · **Durum:** çözüldü (verifier kabul; d380626 force_logout; dekont dosyası ve talep metni anonim kayıt olarak kalır; web sayfası deploy bekliyor)

### SEC-08 — `/auth/otp/send` ve şifre sıfırlama SMS'inde IP başına sınır yok (SMS pompalama)
- **Önem:** P1 · **Alan:** Güvenlik
- **Konum:** `backend/src/routes/authRoutes.js:45-58`, `backend/src/utils/authRateLimitKey.js`, `backend/src/middlewares/rateLimitMiddleware.js:93-114`
- **Sorun:** `otpLimiter` yalnızca telefon/e-posta anahtarlı. Farklı numaralarla sınırsız SMS tetiklenebilir; tek genel sınır `apiLimiter` (600/15 dk/IP).
- **Neden önemli:** SMS maliyeti ve toll fraud (Twilio/NetGsm faturası).
- **Öneri:** SMS gönderen uçlara ek olarak IP anahtarlı bir limiter eklemek.
- **Efor:** S · **Köklü:** hayır · **Durum:** düzeltildi (de58060)

### ARC-03 — Dekont onayı ve manuel "ödendi" işaretlemede çift ödeme yarışı
- **Önem:** P1 · **Alan:** Mimari (para)
- **Konum:** `backend/src/services/dekontPaymentService.js:32-59,147-212`, `backend/src/services/dekontService.js:488-543`, `backend/src/services/dueService.js:167-249`
- **Sorun:** "Zaten işlendi mi" kontrolü transaction dışında yapılıyor. İki eşzamanlı onay iki `DuePayment` yazar. REJECT dalı da koşulsuz güncelliyor.
- **Neden önemli:** Tahsilat kayıtları şişer; geri alma ucu yok.
- **Öneri:** Transaction içinde koşullu `updateMany` (compare-and-set) yapmak; count 0 ise 409 dönmek. DB unique kısıtı ARC-04'te.
- **Efor:** M · **Köklü:** hayır · **Durum:** düzeltildi (39b05dd, 3894f51; ikinci commit eşzamanlı dekontlarda fazla tahsisi kapatıyor)

### ARC-04 — DB benzersizlik kısıtları eksik: `Due(apartmentId, year, month)`, `DuePayment(dekontId, dueId)`
- **Önem:** P1 · **Alan:** Mimari (para)
- **Konum:** `backend/prisma/schema.prisma:286-288,695-709`, `backend/src/services/dueBulkService.js:92-158`, `backend/src/services/dueExpenseRecalcService.js:168-174`
- **Sorun:** Aynı ay için iki aidat ya da aynı dekont için iki ödeme yarışta oluşabilir. `createMany` `skipDuplicates` olmadan çağrılıyor; `ensureDuesForMonth` kendisine verilen `db` parametresini yok sayıyor.
- **Neden önemli:** Daire çift borçlandırılabilir.
- **Öneri:**
  1. Mevcut mükerrerleri bulan bir rapor sorgusu (insan çalıştırır).
  2. Migration ile unique indeksler.
  3. `skipDuplicates`.
- **Efor:** M · **Köklü:** evet (migration) · **Durum:** düzeltildi, uygulanmadı (migration 20261216120000 hazır; önce node scripts/report-duplicates.js, sonra migrate deploy)

### ARC-05 — Gider paylaşımında kuruş artığı dağıtılmıyor; bölen boş daireleri de sayıyor
- **Önem:** P1 · **Alan:** Mimari (para)
- **Konum:** `backend/src/services/dueExpenseRecalcService.js:46-51,531-533`, `backend/src/services/expenseService.js:108,330,415`, `backend/src/services/siteExpenseService.js:127,181-182`, `backend/src/services/dueBulkService.js:13-18`
- **Sorun:**
  - Payı `roundMoney(total/N)` hesaplıyor ve artığı dağıtmıyor (100/6 → 6 × 16,67 = 100,02).
  - N tüm daireleri sayıyor, ama aidat yalnızca sakinli dairelere açılıyor (`docs/TASARIM_KURALLARI.md` §4).
- **Neden önemli:** Gider toplamı ile tahsil edilen paylar tutmuyor; boş dairelerin payı hiç tahsil edilmiyor.
- **Öneri:** Kuruş bazlı `splitEvenly` (artık deterministik sırayla); bölenin ürün kuralına göre netleştirilmesi.
- **Efor:** L · **Köklü:** evet (iş kuralı) · **Durum:** onaylandı (2026-12-11), uygulanmadı

### ARC-06 — "Toplanan" tutar `Due.status`'tan hesaplanıyor; kısmi ödemeler raporlara girmiyor
- **Önem:** P1 · **Alan:** Mimari (para)
- **Konum:** `backend/src/utils/reportAggregation.js:18-52`, `backend/src/controllers/dashboardController.js:47-57`, `backend/src/jobs/dueAutoGenerateJob.js:51-53`
- **Sorun:** PAID aidatın tamamı "toplanan" sayılıyor; PENDING/OVERDUE aidatlardaki kısmi ödemeler sayılmıyor. Saklanan OVERDUE yalnızca `DUE_AUTO_GENERATE_ENABLED=true` olduğunda güncelleniyor.
- **Neden önemli:** PDF rapor, dashboard ve liste farklı sayılar gösterebilir.
- **Öneri:** Tahsilatı `DuePayment` toplamından türetmek; durum türetmesini tek fonksiyonda toplamak.
- **Efor:** M · **Köklü:** hayır · **Durum:** düzeltildi (6f6f440)

### ARC-07 — Play UGC: mobilde içerik bildirme (şikayet) ve sakin kısıtlama arayüzü yok
- **Önem:** P1 · **Alan:** Mimari / Mağaza politikası
- **Konum:** `mobile/lib/core/constants/api_constants.dart:161-169`, `mobile/lib/features/tickets/domain/entities/ticket_entity.dart:29-30`; backend: `backend/src/routes/ticketRoutes.js:68-72`, `backend/src/routes/apartmentTicketRestrictionRoutes.js:16-32`, `backend/src/routes/meRoutes.js:71-72`
- **Sorun:** Backend uçları mevcut (`127fcf0`), ama mobil karşılıkları `d2ceebe` commit'inde silinmiş. Uygulamada içerik bildirme, yöneticinin sakini kısıtlaması ve sakinin kısıtlama gerekçesini görmesi yok.
- **Neden önemli:** Kullanıcı içeriği (talep metni, notlar) olan uygulamalarda uygulama içi bildirme ve engelleme Play UGC politikasının beklentisi. Kısıtlanan sakin neden talep açamadığını göremiyor.
- **Öneri:** `features/tickets` altına "Bildir" aksiyonu, yönetici kısıtlama sheet'i (gerekçe zorunlu) ve sakin kısıtlama banner'ı eklemek (`git show d2ceebe` ile silinen dosyalar referans alınabilir).
- **Efor:** L · **Köklü:** evet (kullanıcıya görünen özellik geri ekleniyor) · **Durum:** çözüldü (9d5ea7b; cihazda görsel kontrol gerekir)

### OPS-01 — Yerel Flutter 3.50 projenin Gradle 8.14 / AGP 8.13.2 / Kotlin 2.2.20 sürümlerini reddediyor
- **Önem:** P1 · **Alan:** Operasyon (yayın)
- **Konum:** `mobile/android/gradle/wrapper/gradle-wrapper.properties:5`, `mobile/android/settings.gradle.kts:22,28`, `mobile/android/gradle.properties:17-19`; kanıt: Flutter SDK `DependencyVersionChecker.kt:93-111` (Gradle < 9.3.1, AGP < 9.1.1, KGP < 2.4.10 = hata)
- **Sorun:** Bu makinede `flutter build appbundle` doğrulama hatasıyla durur. Flutter sürümü hiçbir yerde sabitlenmemiş (CI'da da `stable`).
- **Neden önemli:** İç test AAB'si alınamaz.
- **Öneri:** Kısa vadede ya önceki stable Flutter'a sabitlemek (FVM + `.fvmrc`) ya da `--android-skip-build-dependency-validation` ile derlemek. Kalıcı çözüm Gradle 9.5 / AGP ≥ 9.1.1 / KGP ≥ 2.4.10 yükseltmesi ve `compileSdk 37` uyumu (DEP-11).
- **Efor:** L · **Köklü:** evet · **Durum:** çözüldü (Flutter 3.47.9 sabitlendi; eşikler SDK kaynağından doğrulandı, pub get/analyze/test 3.47.9 ile geçti; AAB derlemesi kullanıcıda)

### OPS-02 — `assetlinks.json` Play App Signing anahtarının SHA-256'sını içermeli
- **Önem:** P1 · **Alan:** Operasyon
- **Konum:** `web/.well-known/assetlinks.json:8`, `web/join/README.md:23-26`, `mobile/android/app/src/main/AndroidManifest.xml:82-90`
- **Sorun:** Dosyada tek parmak izi var. Doküman, parmak izinin upload keystore'dan alınmasını söylüyor. Play App Signing'de kullanıcıya inen APK'yı Google'ın anahtarı imzalar.
- **Neden önemli:** Upload anahtarı yazılıysa `https://aidatpanel.com/join` uygulamayı açmaz; davet akışı tarayıcıya düşer.
- **Öneri:** Play Console → App signing'deki SHA-256'yı eklemek (upload SHA'sı da kalsın) ve `deploy.sh --include-well-known` ile yayınlamak. İnsan adımı.
- **Efor:** S · **Köklü:** hayır · **Durum:** açık (insan)

### OPS-03 — Firebase Phone Auth için SHA-1/SHA-256 kaydı ve Play Integrity API
- **Önem:** P1 · **Alan:** Operasyon
- **Konum:** `mobile/android/app/google-services.json` (prod istemcide tek SHA-1 kaydı)
- **Sorun:** Firebase, Android'de uygulama doğrulamasını Play Integrity ile yapıyor; app-signing anahtarının SHA'ları kayıtlı olmalı. Kayıtlı değilse her girişte reCAPTCHA WebView adımı çıkar.
- **Neden önemli:** 50+ yaş sakinler için girişi zorlaştırır.
- **Öneri:** Upload ve app-signing anahtarlarının SHA-1/256 değerlerini Firebase'e eklemek, Play Integrity API'yi etkinleştirmek, güncel `google-services.json`'u almak, iç test sürümüyle cihazda denemek. İnsan adımı.
- **Efor:** S · **Köklü:** hayır · **Durum:** açık (insan)

### DEP-03 — `PluginRegistrant.kt` reCAPTCHA Enterprise eklentisini kaydetmiyor
- **Önem:** P1 · **Alan:** Bağımlılık (yayın)
- **Konum:** `mobile/android/app/src/main/kotlin/com/aidatpanel/app/PluginRegistrant.kt`, `mobile/android/app/proguard-rules.pro:41`, `mobile/scripts/check_plugin_registrant.ps1:37-41`, `mobile/lib/core/security/recaptcha_enterprise_service.dart:53`
- **Sorun:** Elle yazılmış registrant `com.google.flutter.recaptcha.RecaptchaEnterprisePlugin` sınıfını kaydetmiyor (R8 keep kuralı var). `Recaptcha.fetchClient` release'te `MissingPluginException` atıyor ve hata sessizce yutuluyor.
- **Neden önemli:** SMS toll-fraud savunması Android'de istemci sinyali göndermiyor; `ENFORCE` moduna geçilirse sakin girişi kırılır.
- **Öneri:** Registrant'a ve kontrol scriptine eklemek.
- **Efor:** S · **Köklü:** hayır · **Durum:** düzeltildi (1200fd8)

### DEP-01 — Backend üretim bağımlılıklarında 34 açık (3 critical, 14 high)
- **Önem:** P1 · **Alan:** Bağımlılık
- **Konum:** `backend/package.json`, `backend/package-lock.json`
- **Sorun:** `ws` (bellek tüketimi), `multer` (DoS / `fileSize` bypass), `body-parser`, `proxy-addr` ve firebase-admin'in transitif bağımlılıklarında açık var.
- **Neden önemli:** Tek süreçli API DoS ile düşürülebilir.
- **Öneri:** `npm audit fix` (kırıcı olmayan); ardından `npm test`.
- **Efor:** S · **Köklü:** hayır · **Durum:** kısmen düzeltildi (15fab70; 34 → 19 açık, kritik yok; kalanlar zod 4 / sharp / uuid / file-type kırıcı yükseltmesi ister, DEP-05 ile birlikte)

### DEP-02 — `sharp` 0.33.5 ve `file-type` 19 açıklı sürümler
- **Önem:** P1 · **Alan:** Bağımlılık
- **Konum:** `backend/package.json` (sharp, file-type); kullanım: `ocrService.js`, `profilePictureService.js`, `ticketService.js`, `fileValidationService.js`
- **Sorun:** libvips/libheif/librsvg ve `file-type` ASF sonsuz döngü advisory'leri var.
- **Neden önemli:** Hazırlanmış bir yükleme API'yi kilitleyebilir.
- **Öneri:** `sharp` → ^0.35.6, `file-type` → ^22. Önce DEP-04 (npm 12 install script onayı) yapılmalı, sonra yükleme uçları smoke test edilmeli.
- **Efor:** M · **Köklü:** hayır · **Durum:** açık

### TST-01 — Backend CI kırmızı: auth entegrasyon mock'u ve `node:test` dosyaları
- **Önem:** P1 · **Alan:** Test
- **Konum:** `backend/__tests__/integration/auth.test.js:24-27`, `backend/__tests__/bankReceiptProfiles.test.js`, `backend/__tests__/trIbanBank.test.js`, `backend/tools/ibanRecipientMatch.test.mjs`, `backend/package.json` (`test:dekont-regex` olmayan bir dosyayı gösteriyor)
- **Sorun:** Mock'ta `otpLimiter` yok. İki `node:test` dosyası jest'te "test bulunamadı" ile düşüyor. `tools/ibanRecipientMatch.test.mjs` hiç çalışmıyor.
- **Neden önemli:** CI her zaman kırmızı, gerçek regresyonlar görünmüyor; dekont regex testleri koşmuyor.
- **Öneri:** Mock'u düzeltmek, `node:test` dosyalarını jest'e çevirmek, ölü script'i kaldırmak.
- **Efor:** S · **Köklü:** hayır · **Durum:** düzeltildi (3d79e46)

### TST-02 — Mobil CI `flutter analyze` 257 info yüzünden kırmızı
- **Önem:** P1 · **Alan:** Test
- **Konum:** `.github/workflows/mobile-ci.yml:35`
- **Sorun:** Info'ların 252'si Flutter 3.50'deki `material_ui` deprecation uyarısı; analyze non-zero dönüyor.
- **Neden önemli:** CI her PR'da kırmızı.
- **Öneri:** `flutter analyze --no-fatal-infos`; ayrıca 5 gerçek info'yu (3 `unawaited_return_in_try_block` vb.) düzeltmek.
- **Efor:** S · **Köklü:** hayır · **Durum:** çözüldü (a3d1157)

### TST-03 — Para ve yetki çekirdeği testsiz: `dekontPaymentService`, `dekontService` erişim/review, `utils/access.js`, `updateDueStatusService`
- **Önem:** P1 · **Alan:** Test
- **Konum:** `backend/src/services/dekontPaymentService.js:24-248`, `backend/src/services/dekontService.js:40-62,483-549`, `backend/src/utils/access.js:8-120`, `backend/src/services/dueService.js:161-186`
- **Sorun:** Para yazan ve bina kapsamını kontrol eden fonksiyonların gerçek implementasyonu hiçbir testte çalışmıyor (yalnızca mock'lanıyor).
- **Neden önemli:** Tek satırlık bir `where` kaldırılırsa IDOR açılır ve hiçbir test kırılmaz.
- **Öneri:** Mock prisma ile senaryo testleri: başka yönetici → 404/403; çift onay → 409; FIFO; kırpma.
- **Efor:** M · **Köklü:** hayır · **Durum:** düzeltildi (paymentConcurrency, ownershipAndSensitiveFields, access ve dekont erişim testleri; bf83acd ve sonrası)

### TST-04 — Banka dekont profillerinde 8 bankanın örnek metin testi yok; `parseTrAmount` testsiz
- **Önem:** P1 · **Alan:** Test
- **Konum:** `backend/src/constants/bankReceiptProfiles.js:128-317`, `backend/__tests__/bankReceiptProfiles.test.js` (yalnızca Kuveyt Türk), `backend/src/utils/parseTrAmount.js`
- **Sorun:** Ziraat, İş Bankası, Garanti, Halkbank, Vakıfbank, YKB, Akbank ve QNB için fixture yok.
- **Neden önemli:** Banka şablon değiştirince regex sessizce bozulur; tutar yanlış okunabilir.
- **Öneri:** `__tests__/fixtures/dekont/<banka>.txt` (anonimleştirilmiş pdfjs çıktısı) + tablo güdümlü testler. Gerçek dekont örneklerini kullanıcı sağlamalı.
- **Efor:** M · **Köklü:** hayır · **Durum:** açık

### UX-01 — Ana listelerde hata durumu yok; API hatası "kayıt yok" gibi görünüyor
- **Önem:** P1 · **Alan:** UX
- **Konum:** `mobile/lib/features/dues/presentation/screens/resident_dues_tab.dart:125`, `.../manager_dues_tab.dart:206`, `mobile/lib/features/tickets/presentation/screens/resident_tickets_tab.dart:84`, `mobile/lib/features/sites/presentation/screens/site_expenses_screen.dart:150`
- **Sorun:** Hata durumunda boş durum dalı çalışıyor ve "Henüz aidat kaydı yok" yazıyor.
- **Neden önemli:** Bağlantısı kopan sakin borcu olmadığını sanabilir.
- **Öneri:** Hata varken `AsyncErrorWidget` ile "Tekrar dene" göstermek.
- **Efor:** S · **Köklü:** hayır · **Durum:** düzeltildi (3f188b3)

### UX-02 — Alt gezinme, araç çubuğu ve durum rozetlerinde 10-12sp metin
- **Önem:** P1 · **Alan:** UX
- **Konum:** `mobile/lib/shared/widgets/dashboard/dashboard_bottom_nav_bar.dart:170`, `mobile/lib/shared/widgets/detail_bottom_toolbar.dart:103`, `mobile/lib/features/dues/presentation/widgets/due_transaction_status_chip.dart:75`, `.../dues_status_filter_bar.dart:64`, `mobile/lib/features/tickets/presentation/widgets/ticket_detail_content_card.dart:101`
- **Sorun:** Tasarım sisteminin 14sp alt sınırının altında metin var.
- **Neden önemli:** 50+ kullanıcı ana gezinme etiketlerini okuyamaz.
- **Öneri:** `AppTypography.label` (14sp) kullanmak; taşmalara karşı `maxLines`/`FittedBox` eklemek. Her ekran cihazda kontrol edilmeli.
- **Efor:** S · **Köklü:** hayır · **Durum:** kısmen düzeltildi (bulgudaki 5 yer 14sp; cihazda görsel kontrol gerekli; diğer ekranlarda 45 adet <14sp `fontSize` sabiti kaldı)

## Bulgular — P2 ve P3 (özet tablo)

Ayrıntılı gerekçeler denetçi notlarındadır; uygularken ilgili dosyayı okuyarak doğrula.

### Güvenlik

| ID | Önem | Başlık | Konum | Öneri | Efor | Köklü | Durum |
|---|---|---|---|---|---|---|---|
| SEC-09 | P2 | `complete-resident-join` doğrulama adımına bağlı değil (telefon squatting) | `backend/src/services/otpService.js:620-720` | Tek kullanımlık continuation token | M | evet | onaylanmadı (2026-12-11) |
| SEC-10 | P2 | Admin giriş limiti panelin tek IP'sini görüyor; refresh limitsiz; admin API herkese açık | `backend/src/middlewares/adminRateLimitMiddleware.js`, `adminpanel/src/services/apiClient.js:82-100`, `backend/src/routes/adminRoutes.js:50` | XFF iletimi + e-posta+IP anahtarı; nginx'te admin yolunu panel IP'sine kısıtlama | M | evet (sunucu) | kısmi (264b333, canlıda 2026-12-30: IP iletimi, IP + hesap limiti, yenileme limiti; kalan: `api` vhost'unda `/api/v1/admin` dışarıya kapatılacak) |
| SEC-11 | P2 | Admin panel: CSRF token yok, çerezde `secure` yok, CSP gevşek, CDN'de SRI yok | `adminpanel/src/routes/authRoutes.js:21-31`, `adminpanel/src/app.js:30-43` | `secure` + CSRF double-submit + nonce/SRI | M | hayır | kısmen düzeltildi (0413df3; admin CSRF + SRI; CSP unsafe-inline/eval kaldı; verifier'ın bulduğu bozuk form regresyonu düzeltildi, tests/csrf-forms.test.js) |
| SEC-12 | P2 | `trust proxy: 1`; `apiLimiter` auth'tan önce çalıştığı için hep IP anahtarlı | `backend/index.js:39,63`, `rateLimitMiddleware.js:21-46` | nginx `real_ip` (Cloudflare), Node'u loopback'e bağlamak, kullanıcı limiti auth sonrası | M | evet (sunucu) | kısmi (264b333, canlıda 2026-12-30: `trust proxy: loopback`, 127.0.0.1 dinleme, geçerli belirteçte kişi başına limit; kalan: `admin` vhost'unda Cloudflare `real_ip`) |
| SEC-13 | P2 | WebSocket: iptal edilmiş oturum kontrolü yok, `maxPayload` varsayılan 100 MiB, token sorguda | `backend/src/realtime/wsGateway.js:18-62` | Oturum kontrolü, `maxPayload: 4096`, ping/pong | M | hayır | kısmen düzeltildi (3d1e09d; token hâlâ sorguda, mobil sözleşmesi değişmedi) |
| SEC-14 | P2 | FCM token'ı başka kullanıcılarda tekilleştirilmiyor; ortak cihazda bildirim sızıntısı | `backend/src/services/fcmTokenService.js:10-26` | Kayıtta aynı token'ı diğer kullanıcılardan silmek | S | hayır | düzeltildi (a072718) |
| SEC-15 | P2 | Şifre sıfırlama kodu 6 karakter ve kullanıcıya bağlı değil; `deliveredVia` hesap varlığını sızdırıyor | `backend/src/services/passwordResetService.js:23,310-335` | Kimlik + kod birlikte, deneme sayacı, 8+ karakter | M | evet (sözleşme) | onaylanmadı (2026-12-11) |
| SEC-16 | P2 | Açılışta env doğrulaması yok; admin JWT `JWT_SECRET`'a geri düşüyor | `backend/index.js:110-137`, `backend/src/utils/adminTokens.js:10` | zod env şeması; üretimde fallback'i kaldırmak | S | evet (prod açılışı) | düzeltildi (ab9c6e3; üretimde ADMIN_JWT_SECRET zorunlu, VPS .env hazırlanmalı) |
| SEC-17 | P2 | Tesseract/pdftoppm `execFile` zaman aşımsız; regex girdisine üst sınır yok | `backend/src/utils/runTesseract.js:30-37`, `backend/src/services/ocrService.js:46` | `timeout` + `maxBuffer` + metin uzunluk sınırı | S | hayır | düzeltildi (b55ec02) |
| SEC-18 | P2 | Admin yedeği: `pg_dump` parolası argv'de, dump şifresiz, saklama süresi yok | `backend/src/services/admin/adminBackupService.js:19-100` | `PGPASSWORD` env, 0600, şifreleme, rotasyon | M | hayır | kısmen düzeltildi (a29133a; parola argv dışı, 0600, isteğe bağlı saklama süresi; dump şifrelemesi yok) |
| SEC-19 | P2 | Avatar/talep eki MIME'a güveniyor; GIF ham yazılıyor | `backend/src/services/me/profilePictureService.js:21-62`, `backend/src/routes/ticketRoutes.js:6-16` | Magic-byte kontrolü; GIF'i de sharp ile yeniden kodlamak | S | hayır | düzeltildi (4496267) |
| SEC-20 | P2 | Seed admin betiğinde sabit varsayılan SUPER_ADMIN parolası | `backend/scripts/seed-admin.js:12-13` | Parola verilmezse hata ile çıkmak | S | hayır | düzeltildi (647d3a7) |
| SEC-21 | P2 | Limitler `NODE_ENV!=='production'` ise gevşiyor; `AIDATPANEL_E2E=1` limiti kapatıyor | `backend/src/middlewares/rateLimitMiddleware.js:14-26` | Prod'da E2E bayrağı açıksa açılışta uyarı/ret | S | hayır | düzeltildi (1caf009) |
| SEC-22 | P2 | Log hijyeni: SMS gövdesi (sıfırlama kodu), e-posta alıcısı, `DEKONT_DEBUG` varsayılan açık | `backend/src/services/sms/sendSms.js:38`, `backend/src/services/email/resendEmail.js:37`, `backend/src/utils/dekontDebug.js:7` | Gövdeyi loglamamak, redact yolları, debug varsayılanını kapatmak | S | hayır | düzeltildi (e1a2b02, 068758e) |
| SEC-23 | P2 | Mükerrer dekont 409 yanıtı başka sakinin dekontunu döndürüyor; dosya GET'i kayıt siliyor | `backend/src/services/dekontService.js:182-203,551-583` | Ayrıntıyı yalnızca kendi kaydına dönmek | S | hayır | düzeltildi (8063ea9, ekleme: yeniden yüklemede yalnız yönetilebilir ve ödemesiz kayıt temizlenir) |
| SEC-24 | P3 | Sertifika sabitleme varsayılan kapalı, yedek pin yer tutucu; eski dokümanlar "tamam" diyordu | `mobile/lib/core/network/certificate_pinning.dart:10-25` | Bilinçli kapalı olduğunu belgelemek ya da SPKI pin + gerçek yedekle açmak | S | hayır | açık |
| SEC-25 | P3 | Admin hata yanıtları Prisma meta bilgisini sızdırıyor; P2002 → 400 | `backend/src/middlewares/errorHandler.js:48-81` | `error` alanını yalnızca geliştirmede döndürmek | S | hayır | düzeltildi (c969f3a; P2002 durum kodu 400 olarak bırakıldı, ARC-10 ile birlikte) |
| SEC-26 | P1 | Yanlış adlandırılmış sır dosyaları (`key.properties.txt`, noktasız `backend/env`) ignore kurallarına takılmadan eski bir dala commit edilmiş | `.gitignore` | Dalı silmek, ignore kalıplarını genişletmek, sırları yenilemek | S | evet (sır yenileme) | kısmi (2026-12-29: JWT, admin ve veritabanı sırları canlıda yenilendi, eskileri reddediliyor; RevenueCat webhook sırrı ve keystore şifreleri kullanıcıda) |
| SEC-27 | P1 | `/auth/refresh` hız sınırı anahtarı token'ın ilk 32 karakteriydi (herkeste aynı JWT başlığı): birkaç düzine başarısız yenileme tüm kullanıcıların yenilemesini 15 dk kapatıyordu | `backend/src/utils/authRateLimitKey.js` | Token'ın SHA-256 özeti | S | hayır | düzeltildi (9dadfd0, canlıda) |

### Mimari ve para

| ID | Önem | Başlık | Konum | Öneri | Efor | Köklü | Durum |
|---|---|---|---|---|---|---|---|
| ARC-08 | P2 | Kısıtlama spec boşlukları: gerekçe opsiyonel, sakine bildirim yok, EXPIRED audit kaydı job'a bağlı, jenerik 403 | `backend/src/services/ticketModerationService.js`, `backend/src/validators/moderationSchemas.js:17-21`, `backend/src/jobs/ticketRestrictionExpiryJob.js:9-13` | `note` zorunlu, bildirim, 403 + `{reason, expiresAt}` | M | evet | çözüldü (9d5ea7b) |
| ARC-09 | P2 | Şikayet akışının çözümleme adımı yok; NULL `ticketUpdateId` unique'i işlemiyor | `ticketModerationService.js:76-142`, `schema.prisma:426-438` | Rapor durumu + admin aksiyonları | L | evet | onay bekliyor |
| ARC-10 | P2 | Dekont `@@unique([buildingId, referenceNumber])` P2002 → EXTRACT_FAILED + ham Prisma mesajı | `backend/src/services/dekontVerificationService.js:117-197`, `schema.prisma:567` | Kısmi unique indeks; P2002'yi `duplicate_reference`'a çevirmek | M | evet | onay bekliyor |
| ARC-11 | P2 | Parser güvenilirliği: `parseTrAmount("1.000")=1`, `rawtext_scan` IBAN'ı her yerde arıyor, ilk eşleşen profil kazanıyor, sabit güven skoru | `backend/src/utils/parseTrAmount.js:25-30`, `backend/src/utils/iban.js:84-89`, `bankReceiptProfiles.js:344-369`, `ocrService.js:93-117` | Binlik desen tanıma; alıcı etiketi yakınında eşleşme | M | hayır | kısmen düzeltildi (a986365; yalnız parseTrAmount binlik noktası) |
| ARC-12 | P2 | Banka regex'leri 378 satırlık tek `constants/` dosyasında; profil başına modül yok | `backend/src/constants/bankReceiptProfiles.js` | `src/services/dekontParsing/profiles/<banka>.js` + golden fixture'lar | M | hayır | açık |
| ARC-13 | P2 | Yeniden hesaplama N+1 ve transaction'sız; çok aylı gider yarıda kalabilir | `backend/src/services/dueExpenseRecalcService.js:179-300`, `expenseService.js:345-379` | Batch fonksiyonu + tek transaction | M | hayır | açık |
| ARC-14 | P2 | Para hesapları JS `Number` ile; tek para yardımcısı yok | `dueExpenseRecalcService.js:11-44`, `duePaymentTotals.js`, `reportAggregation.js` | `utils/money.js` (kuruş integer) | L | evet | kısmen düzeltildi (utils/money.js eklendi; duePaymentTotals ve roundMoney buna bağlandı; dueExpenseRecalcService içindeki kalan float toplamlar ARC-05 ile taşınacak) |
| ARC-15 | P2 | Dekont kuyruğu bellekte; restart'ta RECEIVED/EXTRACTING durumundaki işler takılıyor | `backend/src/services/dekontPipelineQueue.js`, `backend/index.js:110-137` | Açılışta takılı kayıtları yeniden kuyruğa almak | S | hayır | düzeltildi (f09538f; yalnız dekont hattı, gider OCR durumsuz) |
| ARC-16 | P2 | Graceful shutdown: yalnızca SIGTERM dinleniyor (PM2 SIGINT gönderir); job'lar ve WS kapatılmıyor | `backend/index.js:160-171` | SIGINT+SIGTERM, job stop, zaman aşımı | S | hayır | düzeltildi (eace7df, 21b7465; PM2 varsayılan kill_timeout 1,6 sn, `--kill-timeout 10000` önerilir) |
| ARC-17 | P2 | `getDueTransactionsService` tüm kayıtları çekiyor; cursor kullanılmıyor | `backend/src/services/dueService.js:305-386` | `occurredAt` cursor ile sayfalama | M | hayır | açık |
| ARC-18 | P2 | Dashboard controller'da Prisma kullanımı; ay `new Date()` ile sunucu saatinden | `backend/src/controllers/dashboardController.js:25-27,147-149` | `getIstanbulYearMonth()` + servise taşımak | S | hayır | düzeltildi (3d8a52d) |
| ARC-19 | P2 | 500+ satırlık dosyalar; `dueExpenseRecalcService` ↔ `siteExpenseAllocationService` döngüsel import | `otpService.js` (919), `auth_onboarding_screen.dart` (1837) vb. | Modüllere bölmek | L | hayır | açık |
| ARC-20 | P2 | Bina ve site gideri mantığı kopya; breakdown başlıkları API'de Türkçe sabit metin | `dueExpenseRecalcService.js:318-479`, `:143,150,331,419,634` | Tek fonksiyon; `kind` + slang | M | evet (sözleşme) | onay bekliyor |
| ARC-21 | P2 | Para JSON sözleşmesi string/number karışık; mobil `toStringAsFixed(0)` kuruşu atıyor; `serializeDueForApi` maskelemesi | `backend/src/utils/duePaymentTotals.js:20-25`, `mobile/lib/features/dues/presentation/utils/dues_ui_helpers.dart:190,204`, `dueStatus.js:73-81` | Tek biçim; mobilde ortak formatter | M | evet (sözleşme) | kısmen düzeltildi (baf3773; mobil gösterim tek yardımcıdan, kuruş korunuyor; backend JSON string/number sözleşmesi değişmedi) |
| ARC-22 | P2 | Bina silinince dekont/makbuz/ek dosyaları diskte kalıyor (KVKK) | `backend/src/services/buildingService.js:275-393` | Commit sonrası dosya temizliği; soft-delete | M | evet | çözüldü (4b03f7d; verifier kabul) |
| ARC-23 | P3 | Para zod şemalarında üst sınır ve 2 ondalık kuralı yok | `backend/src/validators/*Schemas.js` | Ortak `moneySchema` | S | hayır | düzeltildi (6d5cc91; dekont `amount` alanı kendi dönüşümüyle kaldı) |
| ARC-24 | P3 | Hata yanıt zarfı tutarsız (`errors`/`error`/`data`), makine okunur `code` yok | `backend/src/middlewares/errorHandler.js` | Tek zarf + `code` | M | evet | onay bekliyor |
| ARC-25 | P3 | Şemada `targetYear @default(2026)` | `backend/prisma/schema.prisma:209,310` | Varsayılanı kaldırmak | S | evet | onay bekliyor |
| ARC-26 | P1 | OCR hattı yöneticinin red/onay kararını koşulsuz eziyordu; reddedilen dekont MATCHED olup otomatik ödenebiliyordu (doğrulama sırasında bulundu) | `backend/src/services/dekontVerificationService.js` | Hattaki durum yazımlarını koşullu `updateMany` yapmak | S | hayır | düzeltildi (4b60ab4) |

### Bağımlılıklar ve yayın

| ID | Önem | Başlık | Konum | Öneri | Efor | Köklü | Durum |
|---|---|---|---|---|---|---|---|
| DEP-04 | P2 | npm 12 install script'lerini engelliyor (prisma, @prisma/engines, sharp…); `allowScripts` yok | `backend/package.json` | VPS npm sürümünü kontrol etmek; `npm approve-scripts` | S | hayır | açık |
| DEP-05 | P2 | Node 20 EOL (2026-04); CI Node 20'de; `engines` alanı yok | `.github/workflows/backend-ci.yml:48` | Node 24 LTS (VPS + CI) | M | evet | kısmen düzeltildi (CI Node 24, engines >=22; VPS Node sürümünü kullanıcı yükseltmeli) |
| DEP-06 | P2 | `deploy.sh`: `npm ci ... 2>/dev/null \|\| npm install` hatayı yutuyor; `prisma` devDependency | `backend/scripts/deploy.sh:176-178` | Fallback'i kaldırmak; `prisma`'yı dependencies'e almak | S | evet (deploy) | onay bekliyor |
| DEP-07 | P2 | adminpanel'de 4 açık (express transitif) | `adminpanel/package-lock.json` | `npm audit fix` | S | hayır | düzeltildi (ed4214d) |
| DEP-08 | P2 | `file_picker` beta sürümde (`^12.0.0-beta.7`); stabil 12.3.0 var | `mobile/pubspec.yaml:50` | Yükseltip cihazda dekont yüklemeyi denemek | S | hayır | açık |
| DEP-09 | P2 | Flutter SDK sabitlenmemiş; lock drift SDK kaynaklı | `mobile/pubspec.yaml`, `.github/workflows/mobile-ci.yml` | `.fvmrc` + CI `flutter-version` | S | hayır | çözüldü (.fvmrc + CI flutter-version 3.47.9) |
| DEP-10 | P2 | `require(key.properties)` debug build'i de kırıyor; CI Android build almıyor | `mobile/android/app/build.gradle.kts:71-85` | İmzalamayı koşullu yapmak; CI'a debug APK eklemek | M | evet (imzalama) | onay bekliyor |
| DEP-11 | P2 | `compileSdk 37`, AGP 8.13'ün desteklediği üst sınırın (36.1) üstünde; mapping.txt stub riski | `mobile/android/app/build.gradle.kts:21` | OPS-01 ile birlikte çözmek; ilk AAB'de mapping boyutunu kontrol etmek | S | evet | onay bekliyor |
| DEP-12 | P3 | Kullanılmayan bağımlılıklar (`url_launcher`, `cupertino_icons`, `mocktail`); `dependency_overrides` | `mobile/pubspec.yaml:17,62,75,82-84` | Kaldırmak (registrant ve proguard ile birlikte) | S | hayır | kısmen düzeltildi (üç kullanılmayan bağımlılık ve kayıt/proguard kuralı kaldırıldı; dependency_overrides duruyor; pubspec.lock elle budandı, 3.47.9 ile pub get doğrulanmalı) |
| DEP-13 | P3 | Aralık içi güvenli minor/patch güncellemeler (Prisma 7.10, Firebase, RevenueCat…) | `backend/package.json`, `mobile/pubspec.yaml` | İlk iç test AAB'sinden sonra | S | hayır | açık |
| DEP-14 | P3 | Major yükseltmeler (Firebase 5/7, purchases 11, zod 4, firebase-admin 14…) | aynı | Yayın sonrası, sırayla | L | evet | onay bekliyor |
| DEP-15 | P3 | Kalıntılar: eski `com/aidatpanel/aidatpanel/MainActivity.kt`, repoda izlenen `*.tar.gz` / `Arşiv.zip`, Jetifier | `mobile/android/app/src/main/kotlin/com/aidatpanel/aidatpanel/`, `backend/*.tar.gz`, `adminpanel/Arşiv.zip`, `web/Arşiv.zip` | Silmek; Jetifier OPS-01 ile | S | hayır | düzeltildi (e5857b7; izlenmeyen Arşiv.zip dosyalarına dokunulmadı) |
| DEP-16 | P3 | Satır sonu politikası yok: `backend/src` içinde CRLF ve LF dosyalar karışık; düzenleyiciler dosyayı topluca çevirip diff'i şişirebiliyor | repo kökü (`.gitattributes` yok) | `.gitattributes` ile tek politika (ayrı commit, toplu normalizasyon) | S | hayır | açık |

### Test

| ID | Önem | Başlık | Konum | Öneri | Efor | Köklü | Durum |
|---|---|---|---|---|---|---|---|
| TST-05 | P2 | Talep kısıtlaması ve süre dolum job'u testsiz | `ticketModerationService.js`, `ticketRestrictionExpiryJob.js` | Fake timers ile testler | M | hayır | çözüldü (kısıt kontrolü, süre dolum servisi ve job fake timer testleri) |
| TST-06 | P2 | Rate limit'in route'lara bağlandığını doğrulayan test yok | `authRoutes.js`, `rateLimitMiddleware.js` | 429 testleri | M | hayır | çözüldü (auth rotalarındaki limiter bağlantıları test ediliyor) |
| TST-07 | P2 | `fileValidationService` testsiz; yol sürümünde ilk chunk 5 bayttan kısaysa PDF imza kontrolü atlanıyor | `backend/src/services/fileValidationService.js:71-146` | Parametrik testler + imza kontrolünü düzeltmek | S | hayır | düzeltildi (a1109d5) |
| TST-08 | P2 | Gider bölme/yuvarlama sınır durumları ve `siteExpenseAllocationService` testsiz | `__tests__/dueExpenseRecalcService.test.js` | Toplamı koruma testleri (ARC-05 ile) | S | hayır | açık |
| TST-09 | P2 | `dekontBusinessRules`/`Verification` testsiz (tolerans, IBAN, mükerrer referans) | `dekontBusinessRulesService.js`, `dekontVerificationService.js` | Senaryo testleri | M | hayır | kısmen düzeltildi (dekontBusinessRules senaryo testleri; dekontVerificationService hattı ARC-26/ARC-15 testleriyle kapsanıyor) |
| TST-10 | P2 | Mobil auth (AuthNotifier, token yenileme, JwtUtils, PhoneUtils) testsiz | `mobile/lib/features/auth/`, `mobile/lib/core/network/` | Saf birim testleri | M | hayır | açık |
| TST-11 | P3 | Coverage eşiği yok; CI'daki Postgres servisi hiçbir testte kullanılmıyor | `backend/jest.config.js`, `backend-ci.yml` | `coverageThreshold` (kritik dizinler) | M | hayır | açık |

### UX / Arayüz

| ID | Önem | Başlık | Konum | Öneri | Efor | Köklü | Durum |
|---|---|---|---|---|---|---|---|
| UX-03 | P2 | Tipografi token'ları < 14sp (`AppTypography.caption` 13sp, `ProfileSettingsUi` 11-13sp) + 38 dosyada 50 literal | `mobile/lib/core/theme/app_typography.dart:75`, `profile_settings_ui.dart:74-103` | Token'ları 14sp tabanına çekmek; literal'leri kaldırmak | M | hayır | çözüldü (61cb58b) |
| UX-04 | P2 | Dekont onay/red geri alınamaz, ama onay diyaloğu yok | `mobile/lib/features/dekont/presentation/screens/dekont_detail_screen.dart:633-649` | AlertDialog (tutar + "geri alınamaz") | S | hayır | düzeltildi (efae01f) |
| UX-05 | P2 | Para biçimi tutarsız (`₺1250`, `1250.00 ₺`, `₺1.250,00`); `formatWithCode` binlik ayraç kullanmıyor | `dues_ui_helpers.dart:190,204`, `expense_list_item_card.dart:119,129`, `app_currency_format.dart:46` | Hepsini `AppCurrencyFormat.format` üzerinden geçirmek | M | hayır | çözüldü (baf3773; subscription_screen kendi biçimleyicisini koruyor) |
| UX-06 | P2 | Tarih biçimi tutarsız; 3 yerde `padLeft` ile elle yazılmış, `toLocal()` yok | `mobile/lib/core/utils/app_date_format.dart`, `apartment_ui_utils.dart:103`, `invite_code_helpers.dart:24`, `app_date_field.dart:30` | `AppDateFormat.dateNumeric` | S | hayır | çözüldü (5078a30) |
| UX-07 | P2 | IconButton'larda tooltip/Semantics eksik (296 ikon butonuna karşı 27 etiket) | `login_screen.dart:225`, `reset_password_screen.dart:332,356` vb. | `tooltip: context.t...` | M | hayır | çözüldü (1c7c7a8) |
| UX-08 | P2 | 48dp altı dokunma alanları (40×40, 24×24); nav/segment `GestureDetector` ile, semantik bilgi yok | `building_residents_screen.dart:581`, `site_detail_screen.dart:289`, `profile_details_screen.dart:1058` | `minimumSize 48`, `Semantics(button, selected)` | S | hayır | kısmen düzeltildi (7f953e0; 40/24dp düğmeler 48dp; GestureDetector tabanlı gezinme/segment semantiği kaldı) |
| UX-09 | P2 | Hata durumunda "Tekrar dene" yok | `manager_dekonts_screen.dart:231-247`, `my_dekonts_screen.dart:168`, `due_transactions_screen.dart:162-178`, `manager_overdue_apartments_screen.dart:74-85` | `AsyncErrorWidget(onRetry)` | S | hayır | çözüldü (2d39669) |
| UX-10 | P2 | 200ms üstü animasyonlar (segment 280ms, onboarding 400ms); ölü `TintDashboardTile`/rolling widget'lar | `sliding_segmented_control.dart:31`, `onboarding_step_transition.dart:4` | 200ms + `easeInOut`; ölü kodu silmek | S | hayır | kısmen düzeltildi (5078a30; süreler 200ms, easeInOutCubic ve ölü TintDashboardTile/rolling widget kaldı) |
| UX-11 | P2 | Hata ve segment bileşenleri kopya; `AsyncErrorWidget` `features.buildings.tekrarDene` anahtarını kullanıyor | `async_error_widget.dart:55`, `dues_segment_toggle.dart`, `sign_up_role_toggle.dart` | Tek bileşen; `common.tryAgain` | M | hayır | kısmen düzeltildi (2d39669; anahtar common.tryAgain, kopya segment bileşenleri kaldı) |
| UX-12 | P3 | Metin: "Email"/"E-posta" karışık; davet kodu örneği yanlış (`APF-45532`); kişiye özel hint'ler | `mobile/lib/l10n/strings_tr.i18n.json:564-566,641,793,808-809,934` | Terim birliği ve gerçek format | S | hayır | çözüldü (1c7c7a8) |
| UX-13 | P3 | Aidat/site gideri alanları yalnızca tam sayı kabul ediyor (kuruş girilemiyor) | `add_building_screen.dart:395`, `add_site_screen.dart:311`, `site_expense_form_screen.dart:108` | Ondalık klavye + ortak parser (ARC-02) | M | hayır | çözüldü (d110235) |

### Dokümantasyon ve Operasyon

| ID | Önem | Başlık | Konum | Öneri | Efor | Köklü | Durum |
|---|---|---|---|---|---|---|---|
| OPS-04 | P2 | Play Data Safety dışa aktarımı "kullanıcı veri silme talep edebilir: Hayır" diyor; uygulamada silme var | `resources/play-console/data_safety_export.csv:11-13` | Play Console'da "Evet" yapmak (insan) | S | hayır | açık (insan) |
| OPS-05 | P2 | Üretimde `DUE_AUTO_GENERATE_ENABLED` ve `TICKET_RESTRICTION_JOB_ENABLED` açık mı bilinmiyor (`.env.example`'da yorum satırı) | `backend/.env.example:121`, `backend/src/jobs/*` | VPS `.env`'de doğrulamak (insan) | S | hayır | açık (insan) |
| OPS-06 | P2 | adminpanel `ecosystem.config.cjs` PM2 adı `aidatpanel-admin`, deploy script'i `aidat-admin` kullanıyor | `adminpanel/ecosystem.config.cjs` | Tek ada indirmek (sunucuda hangisi çalışıyor, insan doğrular) | S | evet (deploy) | onay bekliyor |
| OPS-07 | P1 | Şifre sıfırlama kodları kullanıcıya ulaşmıyor: Resend alan adı doğrulanmamış (403), `TWILIO_PHONE_FROM` tanımsız | canlı `backend/.env`, `passwordResetService.js` | Resend'de `aidatpanel.com` doğrulamak + `RESEND_FROM_EMAIL`; SMS için gönderici numara/başlık | S | hayır | açık (konsol adımı kullanıcıda) |
| DOC-01 | P2 | Bağlam notu "Firebase e-posta/şifre girişine geçildi" diyor; kod Firebase Phone Auth kullanıyor (hiçbir dalda e-posta/şifreli Firebase yok) | `mobile/lib/features/auth/data/datasources/firebase_phone_auth_datasource.dart:136` | Gerçek durum CONTEXT.md'ye yazıldı; Spark plan SMS kotası kullanıcıyla netleşmeli | S | hayır | açık |
| DOC-02 | P3 | Yasal sayfa tarihleri eski (Ağustos/Eylül 2026); `sitemap.xml`'de `hesap-silme.html` yok | `web/gizlilik.html:38`, `web/kvkk.html:38`, `web/hesap-silme.html:40`, `web/sitemap.xml` | İçerik SEC-07 ile birlikte güncellenmeli | S | hayır | açık |
| DOC-03 | P3 | `.env.example` drift: `LOG_LEVEL`, `PRISMA_DATABASE_ADAPTER`, `TESSERACT_CMD/LANG`, `DEKONT_DEBUG` eksik; kullanılmayan `JWT_EXPIRES_IN`, `REFRESH_TOKEN_EXPIRES_IN`, `DEKONT_UPLOAD_RATE_MAX`, `REVENUECAT_API_KEY`, `DEKONT_AI_AUTO_THRESHOLD` | `backend/.env.example` | Senkronize etmek | S | hayır | düzeltildi (710168c) |

## 2026-12-16 ek denetimi: arayüz, hata mesajları, admin panel

Kapsam: mobil yönetici ve sakin ekranları (taşma, boyut/renk tutarlılığı, tekrar eden öğeler, erişilebilirlik), kullanıcıya dönen tüm hata metinleri (backend + mobil + admin panel) ve admin panelin işlev/istatistik/akış eksikleri. Hepsi `claude/denetim-20261211` dalında düzeltildi; yapılmayanlar ayrıca yazıldı.

### Mobil arayüz

| ID | Önem | Başlık | Durum |
|---|---|---|---|
| UX-20 | P2 | Türkçe büyük harf dönüşümü (`i` → `I`) yanlış | çözüldü (4555313, `core/utils/tr_text_case.dart`) |
| UX-21 | P2 | Uyarı metni rengi açık zeminde okunmuyor | çözüldü (731ca22, `AppColors.warningText`) |
| UX-22 | P1 | Yükleme hataları "kayıt yok" boş durumu gibi görünüyor (kalan ekranlar) | çözüldü (79514a7, b752bd6) |
| UX-23 | P2 | Para gösterimi tek kural değil (kuruş, ₺ konumu) | çözüldü (59d2757; tam tutar kuruşsuz, değilse 2 hane; admin panel de aynı kural) |
| UX-24 | P3 | Tarihler `gg.aa.yyyy` değil | çözüldü (c872664) |
| UX-25 | P2 | Site raporunda hata ve önizleme dönüşü | çözüldü (fccb2f7) |
| UX-26 | P2 | `Text.rich` yazı ölçeğini yok sayıyor; "Hatırlat" 48dp altı | çözüldü (ffc0fad) |
| UX-27 | P3 | Ad doğrulama metni çevrilmemiş | çözüldü (333531c) |
| UX-28 | P2 | Kopyala düğmesi 48dp altı, dosya sınırı metni yanlış | çözüldü (93b89b3) |
| UX-29 | P2 | Semantics eksik, bildirim (toast) ekran okuyucuya duyurulmuyor | çözüldü (c6f93cf) |
| UX-30 | P2 | Bina/site liste kartları kopya | çözüldü (1ba33fc, `shared/widgets/property_list_card.dart`) |
| UX-31 | P2 | Aidat durum rozeti kopya ve taşıyor | çözüldü (448bfef, `due_status_badge.dart`) |
| UX-32 | P3 | Davet metinleri sabit yazılmış, bilgi iki kez gösteriliyor | çözüldü (ae78400) |
| UX-33 | P3 | Küçük yönetici akışı sorunları | çözüldü (ef20c99) |
| UX-34 | P2 | OTP/davet kodu yapıştırılamıyor; telefon 11 hane | çözüldü (87728d5) |
| UX-35 | P2 | Bildir/duyuru işlemlerinde onay yok | çözüldü (2eb2750, `showPremiumConfirmSheet`) |
| UX-36 | P2 | Koyu temada eylem rengi kontrastı düşük; bildirimde ham anahtar | çözüldü (bd8fdf1, `AppColors.accentFill` #C2410C) |
| UX-37 | P2 | Şifre değişikliğinde onay yok, telefon biçimi tutarsız | çözüldü (c6351f2) |
| UX-38 | P3 | Tema dışı `fontSize` kalıntıları | çözüldü (ecc07b6) |
| UX-40 | P2 | Gider ekranında `4.200 ₺`, diğer ekranlarda `₺2.805`; talep kartında yalın daire numarası | çözüldü (56a8ca0, emülatörde bulundu) |
| UX-41 | P2 | 1.3× yazıda hızlı işlem kutusu 2 px taşıyor; tek kelimelik sekme etiketi kelime ortasından bölünüyor | çözüldü (497b735, emülatörde bulundu) |
| UX-42 | P2 | Sunucu oturumu reddedince uygulama girişe dönmüyor; geri çağrı hiçbir yere bağlı değildi | çözüldü (d542738; yeni AAB ile yayılır, cihazda görülmedi) |
| UX-39 | P3 | Yönetici grafiklerinde Semantics özeti yok; dekont kart başlığında dosya adı; "ödendi" rozeti kontrastı; form autofill | açık |

### Hata mesajları

Ölçüt: her mesaj ne olduğunu ve ne yapılacağını sade Türkçe söyler; teknik terim (token, ID, sunucu, validasyon, Twilio) ve iç adres sızmaz.

| ID | Önem | Başlık | Durum |
|---|---|---|---|
| ERR-01..05 | P1 | Mobil eşleştirme bağlamsız: her 503 "dekont açılamadı", her 409 "mükerrer yükleme", telefon doğrulama hatası "şifre hatalı", bina kotası "tekrar deneyin", aidat hataları bina silme metni | çözüldü (bd6fd31) |
| ERR-06..08, 19, 24..27 | P2/P3 | Backend: P2002 artık 409 "Bu kayıt zaten mevcut.", P2003 anlaşılır, zod varsayılanları Türkçe (`validators/zodTurkish.js`), token/ID/yol jargonu yok, "Validasyon hatası" → "Girdiğiniz bilgilerde hata var." | çözüldü (626b459) |
| ERR-09..12, 15, 16, 18, 22, 23, 28..31 | P2/P3 | Servis metinleri yönlendirici (kısıtlama, kota, dosya boyutu/türü, şifre, hesap kapalı, SMS gönderilemedi); "Email" → "E-posta" | çözüldü (f8a4b9b, 15b86e4) |
| ERR-13, 14, 17, 20, 21, 32..35 | P2/P3 | Mobil: eksik hata anahtarları, ters çevrilmiş TR/EN metin, üç farklı telefon uyarısı, "Tek kullanımlık şifre"/"Sunucu" jargonu, İngilizce tema alt başlıkları | çözüldü (4c4f85b) |
| ERR-36 | P3 | Mobil eşleştirme hâlâ Türkçe alt dizgiye dayanıyor; kalıcı çözüm backend `code` alanı (API sözleşmesi değişikliği) | açık, onay gerekir |

Jargon taraması testi: `backend/__tests__/errorMessages.test.js`.

### Admin panel

| ID | Önem | Başlık | Durum |
|---|---|---|---|
| ADM-01 | P1 | Tek tip yönetici: rol, davet, iki adımlı doğrulama, oturum yönetimi ve hesap kilidi yok | çözüldü (eec2434; 4 rol, TOTP Süper Admin için zorunlu, 5 hatalı girişte 15 dk kilit, oturum listesi/iptali, tek kullanımlık davet) |
| ADM-02 | P1 | Ekibin ihtiyaç duyduğu istatistikler eksik: dönem karşılaştırmalı KPI, aktivasyon hunisi, tahsilat oranı, dekont/talep sağlığı, sistem durumu, müşteri sağlık puanı, CSV | çözüldü (c1f6382, 3f1840b) |
| ADM-03 | P1 | Arayüz şablon görünümlü; menüler arası bağlantı zayıf, CDN bağımlılığı, tehlikeli işlemlerde onay yok, mobilde tablo taşması, koyu tema yok | çözüldü (0ccb499, 4aa9b2b; açık/koyu tema, Ctrl+K komut paleti, "Dikkat gerektirenler" şeridi, yazarak onay, tablolar dar ekranda karta dönüşür, Alpine/Chart.js/yazı tipi yerel) |
| ADM-04 | P1 | Abonelik, promosyon, sakin ve denetim kaydı listelerinde `limit` metin olarak Prisma'ya gidip 500 veriyordu | çözüldü (8a9ec2c, E2E testinde bulundu) |
| ADM-06 | P1 | Verifier: `next` ile açık yönlendirme (`/\\evil`), TOTP açık hesapta şifre bağlantısı 2FA'yı atlıyor, refresh yarışı oturumu düşürüyor, kilitli hesap 429 ile varlığını ele veriyor, TOTP kodu tekrar kullanılabiliyor, CSV formül enjeksiyonu | çözüldü (4c1da3f) |
| ADM-07 | P3 | Ortak IP yüzünden 5 hatalı deneme tüm ekibi 15 dk kilitler; `ADMIN_ALLOWED_IPS` davet/refresh'te yok; TOTP son sayacı bellekte | kısmi (264b333: ilk ikisi çözüldü; TOTP sayacı şema değişikliği ister) |
| ADM-05 | P3 | Admin oturumlarında görünen IP admin panel sunucusunun IP'si (SEC-12 ile birlikte çözülecek) | kısmi (264b333; panel istemci IP'sini iletiyor, nginx `real_ip` gelene kadar Cloudflare IP'si görünür) |
