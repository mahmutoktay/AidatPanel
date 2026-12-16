# AidatPanel: Proje Bağlamı

> Bu dosya projenin *ne* ve *neden* tarafını anlatır. *Nasıl* tarafı (kod, komutlar) CLAUDE.md ve docs/ARCHITECTURE.md'de.

## Ürün

AidatPanel, Türkiye'deki apartman ve site yöneticileri için mobil aidat yönetim platformudur. Aidat, gider, tahsilat (banka dekontu) ve arıza/talep süreçlerini tek uygulamada toplar; yönetici ile sakin aynı uygulamayı farklı rollerle kullanır. Hedef kitle ağırlıklı olarak 50+ yaş yönetici ve sakinlerdir; bu yüzden arayüz büyük yazı ve dokunma alanlarıyla tasarlanır (bkz. `docs/TASARIM_KURALLARI.md`). Sistem çok kiracılıdır: yönetici → site (isteğe bağlı) → bina → daire hiyerarşisi. Yöneticiler RevenueCat aboneliğiyle ücretlendirilir, sakinler ücretsizdir.

## Kullanıcılar ve roller

| Rol | Kim | Neler yapabilir |
|---|---|---|
| Yönetici (`MANAGER`) | Bina/site yöneticisi; abonelik kısıtlarına tabi | Site/bina/daire CRUD, davet kodu üretme, aidat toplu üretme ve durum güncelleme, gider ve site ortak gideri, tahsilat IBAN tanımı, dekont inceleme, PDF rapor, duyuru, talep yönetimi ve sakin kısıtlama |
| Sakin (`RESIDENT`) | Bir daireye bağlı tek kişi | Kendi aidat ve gider kırılımını görme, dekont yükleme, ödeme (IBAN + açıklama) bilgisi, talep açma, bildirimler, profil ve dil |
| Platform yöneticisi (`AdminUser`: `SUPER_ADMIN`, `SUPPORT`) | AidatPanel ekibi; mobil kullanıcılardan ayrı tablo ve JWT | `adminpanel/` üzerinden kullanıcı/abonelik görüntüleme, promosyon (hediye) verme, yedek alma, denetim kaydı |

Rol enum'u `UserRole` yalnızca `MANAGER` ve `RESIDENT` içerir; platform yöneticisi `AdminRole` enum'u ile ayrı modeldedir.

## Temel akışlar

1. **Sakin katılımı:** Yönetici daire için tek kullanımlık, süreli davet kodu üretir (`AP` + hex, örn. `APB-794-11FF`) → `https://aidatpanel.com/join?code=...` ile paylaşır (uygulama deep link ile açılır) → sakin telefonunu Firebase Phone Auth ile doğrular → yeni sakin ad ve kodu girer (`complete-resident-join`) → JWT alır. Dairesinden çıkarılan sakin `POST /auth/rejoin` ile yeni kodla katılabilir.
2. **Aidat yaşam döngüsü:** Binanın `dueAmount` ve `dueDay` ayarına göre aylık `Due` kayıtları üretilir (günlük bakım job'u veya `POST /buildings/:id/dues/bulk`) → vadesi geçen `PENDING` kayıtlar `OVERDUE` olur → ödeme dekontla veya yöneticinin manuel durum güncellemesiyle `PAID` olur. Boş dairelere aidat üretilmez ve tahsilat istatistiklerine girmez.
3. **Gider → aidat paylaşımı:** Yönetici gider girer (manuel veya makbuz OCR) ve hedef ay/yıl seçer → tutar daire sayısına bölünür (`perUnitAmount`) → pay `DueExpenseCarryforward` ile her dairenin ilgili ay aidatına yansır; sakin ödeme kırılımını görür.
4. **Dekont → ödeme:** Sakin dekont (PDF/görsel) yükler → dosya doğrulama ve hash ile tekrar kontrolü → OCR → alıcı IBAN, referans no ve tutar doğrulaması → durum `MATCHED` / `NEEDS_MANAGER_REVIEW` / `REJECTED` vb. → onayda `DuePayment` oluşur ve tutar aidatlara FIFO dağıtılır → sakine bildirim gider. Yönetici gerekirse `PATCH /dekonts/:id/review` ile elle karar verir.
5. **Talep ve moderasyon:** Sakin talep açar (kategori: şikayet, istek, arıza, diğer; isteğe bağlı ek) → içerik filtresi şüpheli metni `needsReview` olarak işaretler → yönetici durumu günceller; talep veya yanıt `POST /tickets/:id/report` ile bildirilebilir → yönetici ilgili talebe dayanarak sakini kısıtlayabilir (aşağıdaki iş kuralı).
6. **Abonelik kotası:** Yönetici RevenueCat ile Temel (≤20 bina) veya Business (sınırsız) alır → webhook `Subscription` kaydını günceller → `buildingQuotaService` yeni bina eklerken toplam bina sayısını kontrol eder.
7. **Site hiyerarşisi:** `Site` varsayılan aidat, IBAN ve adresi tutar; site altı `Building` bunları devralır veya ezer (`blockLabel` zorunlu). `SiteExpense` tüm site dairelerine eşit paylaştırılır. Site silinince alt binalar ve bağlı veriler cascade silinir.

## Sözlük

| Terim | Anlamı | Koddaki karşılığı |
|---|---|---|
| Aidat | Dairenin aylık ödemesi | `Due` (`DueStatus`: PENDING, PAID, OVERDUE, WAIVED) |
| Ödeme | Aidata yapılan tahsilat kaydı | `DuePayment` |
| Gider | Bina gideri | `Expense` (`ExpenseCategory`) |
| Site ortak gideri | Site geneli gider, tüm site dairelerine paylaşılır | `SiteExpense` |
| Gider payı | Giderin daire aidatına yansıyan kısmı | `DueExpenseCarryforward`, `perUnitAmount` |
| Dekont | Banka havale/EFT belgesi | `Dekont` (`DekontStatus`), `DekontDueAllocation` |
| Tahsilat IBAN | Aidatın yatırılacağı hesap | `collectionIban` (+ `collectionAccountTitle`, `collectionIbanLabel`, `paymentReferenceTemplate`) |
| Davet kodu | Sakini daireye bağlayan tek kullanımlık kod | `InviteCode` |
| Talep | Sakinin arıza/şikayet/istek kaydı | `Ticket`, `TicketUpdate`, `TicketReport` |
| Kısıtlama | Sakinin talep açmasının geçici engellenmesi | `TicketCreationRestriction`, `TicketRestrictionAuditLog` |
| Bina / Blok | Yönetilen yapı; site altındaysa blok | `Building` (`blockLabel`) |
| Site | Birden çok bloktan oluşan yerleşke | `Site` |
| Daire | Binadaki bağımsız bölüm, tek sakinli | `Apartment` |
| Bildirim | Uygulama içi + push bildirim | `Notification` (`NotificationType`) |
| Hediye / promosyon | Admin'in verdiği abonelik süresi | `PromoGrant` |
| Oturum | Cihaz bazlı giriş kaydı | `UserSession` |

## İş kuralları

- **Kısıtlama:** Yönetici, sakinin belirli bir talebi üzerinden onu kısıtlar ve not yazar; gerekçe talep başlığı/metni alıntısı + yönetici notundan oluşur. Kısıtlama 3 gün sonra otomatik kalkar (`expiresAt`; `ticketModerationService.js`), yönetici erken kaldırabilir. Sakin kısıtlamayı ve gerekçesini görür (`GET /me/ticket-restriction`). Her işlem append-only `TicketRestrictionAuditLog`'a yazılır. Not: mobilde kısıtlama arayüzü commit `d2ceebe` ile kaldırıldı; backend uçları durur.
- **Kota:** Kota toplam bina sayısıdır (tekil + site altı bloklar; site başlığı sayılmaz). Aboneliksiz veya süresi dolmuş yönetici mevcut veriyi okur ama yeni bina/blok ekleyemez.
- **Planlar:** Temel `aidatpanel_monthly` ₺200/ay, `aidatpanel_annual` ₺2000/yıl (≤20 bina); Business `aidatpanel_business_monthly` ₺400/ay, `aidatpanel_business_annual` ₺4000/yıl (sınırsız).
- **Hediye abonelik:** `PromoGrant`/`admin_grant` yalnızca AidatPanel veritabanında yaşar. Mağaza webhook'u kaydı güncellerken dönem sonu `max(mevcut, mağaza)` alınır; daha yüksek plan korunur.
- **Telefon tekilliği:** `User.phone` global tekildir; sakin numarası yönetici hesabına eklenemez.
- **Şifre:** Harf + rakam zorunlu, özel karakter isteğe bağlı.
- **Dekont:** Aynı bina için aynı dosya hash'i veya referans no iki kez kabul edilmez. Alıcı IBAN bina/site tahsilat IBAN'ıyla eşleşmezse `RECIPIENT_MISMATCH`.
- **Site → bina devralma:** Binada aidat/IBAN/adres boşsa site varsayılanı kullanılır (`resolveEffectiveBuildingConfig`).
- **Çıkarılan sakin:** Aidat kaydı `residentNameSnapshot` ile açık borç listesinde adını korur.

## Dış bağımlılıklar

| Servis | Ne için | Not |
|---|---|---|
| Firebase Auth (Phone) | Sakin telefon doğrulaması (`POST /auth/firebase-phone`, `User.firebaseUid`) | Kodda sakin SMS girişi Firebase'e taşınmıştır; reCAPTCHA Enterprise + Identity Platform SMS koruması açık |
| Twilio / NetGsm (`SMS_PROVIDER`) | Şifre sıfırlama SMS'i ve eski OTP akışı (`otpService.js`) | Sakin girişi için artık zorunlu değil |
| Resend | Şifre sıfırlama e-postası | Düz token yalnızca e-postada, DB'de SHA-256 özeti |
| RevenueCat | Abonelik satın alma ve webhook | Webhook bearer secret ile korunur |
| Firebase Cloud Messaging / Analytics / Crashlytics | Push, analitik, çökme raporu | Backend `firebase-admin` ile gönderir |
| Cloudflare | DNS + CDN (`aidatpanel.com`) | |
| CloudPanel | Nginx reverse proxy + SSL; WebSocket Upgrade başlıkları geçmeli | |
| Contabo VPS | Sunucu; PM2 ile API ve admin panel | |
| PostgreSQL | Birincil veritabanı (Neon adaptörü desteklenir) | |
| Tesseract / poppler | Dekont ve makbuz OCR (opsiyonel, sunucuda kurulu olmalı) | |

## Yasal ve operasyonel kısıtlar

- **KVKK, tutulan veri:** ad, e-posta, telefon, profil fotoğrafı, FCM token, oturum/cihaz kayıtları, şifre hash'i (bcrypt), Firebase uid; dekont/makbuz dosyaları (IBAN, ad-soyad içerebilir); talep metinleri ve ekleri.
- **Hesap kapatma:** Uygulamada Ayarlar → Profil Detayları → Hesabımı Kapat; uygulamaya erişemeyenler için e-posta (30 gün içinde yanıt). `User.deletedAt` dolunca oturum reddedilir, kayıt silinmez, kişisel alanlar maskelenir (`piiMasking.js`). Yönetici, bina/site kaydı varken hesabını kapatamaz. Geçmiş aidat/ödeme, dekont dosyaları ve talep metinleri anonim olarak saklanabilir. Ayrıntı: `web/hesap-silme.html`, `web/kvkk.html`, `web/gizlilik.html`.
- **Abonelik:** Hesap kapatma mağaza aboneliğini iptal etmez; kullanıcı Google Play'den ayrıca iptal eder.
- **Mağaza:** Android paketi `com.aidatpanel.app`, iOS bundle `com.aidatpanel.mobile`; gizlilik politikası `https://aidatpanel.com/gizlilik.html`. Uygulama sahibi Vefa Yazılım. Sürüm adı (0.6.x → 1.0.0) yalnızca kullanıcı açıkça isterse değişir; her AAB'de `+` sonrası build kodu artar.
- **Dil:** Arayüz Türkçe ve İngilizce (Slang); kullanıcıya görünen metin koda gömülmez.

## Durum

- Yayın durumu: Google Play iç test hazırlığı; sürüm `0.6.14+2000000026` (`mobile/pubspec.yaml`). iOS App Store/TestFlight teknik hazırlığı yapıldı, Apple tarafı insan adımlarını bekliyor.
- Fazlar: FAZ 0–6 onaylı. FAZ 7 (v1.0.0 lansman: mağaza gönderimi, fiziksel regresyon, 1.0.0 etiketi) ve FAZ 8 (site yönetimi: canlı E2E ve onay bekliyor) aktif. Ayrıntı: `PROGRESS.md` ve `docs/yol-haritasi/`.
- Ortamlar: prod `api.aidatpanel.com` (API + WebSocket), `aidatpanel.com` (landing), `admin.aidatpanel.com` (admin panel). Geliştirme: yerel backend (`:4200`) + `main_local.dart` veya `main_dev.dart` (mock).
