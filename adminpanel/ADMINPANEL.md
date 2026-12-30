# AidatPanel Admin Panel

## 1. Amaç ve Kapsam

AidatPanel geliştirici/operasyon ekibi için iç yönetim paneli. `admin.aidatpanel.com` üzerinden deploy edilir.

- Cross-tenant veri erişimi (tüm yöneticiler/sakinler)
- Her hassas işlem `AdminAuditLog` tablosuna yazılır
- Mobil `User` RBAC (`MANAGER`/`RESIDENT`) ile karışmaz — ayrı `AdminUser` tablosu

## 2. Mimari

```
adminpanel/ (Express + EJS + Alpine.js, port 4300, PM2: aidat-admin)
    ↓ HttpOnly çerezler (admin_token 15 dk, admin_refresh 8 sa) + admin JWT (sid taşır)
backend /api/v1/admin/* (Express + Prisma)
    ↓
PostgreSQL (AdminUser, AdminSession, AdminInvite, AdminAuditLog, PromoGrant, UserActivityDaily, DbBackup, …)
```

- Panelde veritabanı erişimi yok; her sayfa backend admin uçlarını çağırır (`src/services/apiClient.js`, zaman aşımı + "Yönetim servisine ulaşılamadı" sayfası).
- Oturum: `requireAdminSession` access süresi dolunca `/auth/refresh` ile yeniler; Süper Admin iki adımlı doğrulamayı kurmadan `/security/totp` dışına geçemez.
- Sayfa iskeleti: `utils/renderPage.js` (menü, bildirimler, kenar çubuğu uyarı sayıları 60 sn önbellek) + `views/partials/shell.ejs`. Menü tanımı ve izinler: `src/utils/nav.js`.
- Alpine, Chart.js, QR üretici ve IBM Plex Sans yerel (`public/js/vendor`, `public/fonts`); CSP'de CDN yok.

## 3. Tasarım Sistemi

- Token'lar `public/css/tokens.css` (primitive → semantik, açık ve koyu tema eşit; `prefers-color-scheme` + elle geçiş, `localStorage ap-theme`). Kopyası `design/tokens.css`.
- Bileşenler tek dosyada: `public/css/app.css`.
- Renk: lacivert marka (`#082860` kenar çubuğu, açık temada birincil düğme `#0b2f6b`), turuncu `#F86000` yalnız dikkat sayıları ve etkin menü işareti için. Durum renkleri yalnız anlam taşır.
- Yazı: IBM Plex Sans, sayılarda tabular rakam.
- İmza öğe: genel bakıştaki "Dikkat gerektirenler" şeridi (inceleme bekleyen dekont, takılan işlem, eski yedek, biten abonelik, şikâyet edilen talep, kilitli ekip hesabı).
- Ortak desenler: breadcrumb, sayfa başlığı + birincil eylem, `Ctrl+K` / `/` komut paleti (sayfa + kişi arama), URL'de kalıcı filtreler, boş/hata durumları, tek seferlik bildirim (flash), tehlikeli işlemde onay diyaloğu (hesap kapatmada "KAPAT" yazarak), 900 px altında tablolar karta dönüşür, 44 px dokunma alanı, görünür odak halkası.
- Grafikler `<canvas data-chart>` + JSON; renkler CSS değişkenlerinden, tema değişince yeniden çizilir. Her grafiğin altında tablo karşılığı vardır.
- Doğrulama: `adminpanel/tests/responsive/` (Playwright, 5 genişlik) ve `tests/pages.test.js` (sahte API'ye karşı tüm sayfalar, rol bazlı görünürlük).

## 4. Rol ve Yetki Matrisi

Kaynak: `backend/src/constants/adminPermissions.js`. Panel menüsü ve düğmeler `/auth/me` izinlerine göre gizlenir; backend her uçta ayrıca kontrol eder.

| İşlem | Salt okunur | Destek | Operasyon | Süper Admin |
| --- | --- | --- | --- | --- |
| Genel bakış, müşteri/dekont/talep listeleri, analitik | ✅ | ✅ | ✅ | ✅ |
| E-posta ve telefonu açık görme | ❌ (maskeli) | ✅ | ✅ | ✅ |
| Şifre sıfırlama gönderme | ❌ | ✅ | ✅ | ✅ |
| Abonelik tanımlama, promosyon | ❌ | ✅ | ✅ | ✅ |
| Denetim kayıtları | ❌ | ✅ | ✅ | ✅ |
| Toplu bildirim, CSV dışa aktarma | ❌ | ❌ | ✅ | ✅ |
| KVKK hesap kapatma | ❌ | ❌ | ❌ | ✅ |
| DB yedek alma/indirme | ❌ | ❌ | ❌ | ✅ |
| Ekip (davet, rol, kilit açma, TOTP sıfırlama) | ❌ | ❌ | ❌ | ✅ |

Giriş: e-posta + şifre → (açıksa) 6 haneli kod veya kurtarma kodu. 5 hatalı girişte hesap 15 dk kilitlenir (mesaj genel kalır). Rol değişince veya hesap devre dışı bırakılınca üyenin tüm oturumları kapanır. Her üye `/security` sayfasından şifresini, iki adımlı doğrulamasını ve açık oturumlarını yönetir.

## 5. Modüller

| Menü | UI | API |
| --- | --- | --- |
| Genel bakış | `/` | `/dashboard/overview`, `/dashboard/alerts`, `/system/health` |
| Yöneticiler | `/customers`, `/users/:id` | `/hierarchy/managers`, `/users/:id`, `/hierarchy/managers/:id/health` |
| Bina gezgini | `/explorer` | `/hierarchy/*` |
| Kişi arama | `/search` | `/users`, `/residents` |
| Abonelikler, Promosyonlar | `/subscriptions`, `/subscriptions/promos` | `/subscriptions`, `/promos` |
| Dekont kuyruğu | `/ops/dekonts` | `/dekonts`, `/dekonts/summary` |
| Talep moderasyonu | `/ops/tickets` | `/tickets`, `/tickets/summary` |
| Bildirim gönder | `/broadcast` | `/notifications/preview`, `/notifications/broadcast` |
| Kullanım ve büyüme | `/analytics` | `/analytics/active-users`, `/dashboard/overview` |
| Ekip | `/team` | `/team*` |
| Denetim kayıtları | `/audit` | `/audit-logs` |
| Yedekler | `/backups` | `/backups*` |
| Sistem durumu | `/system` | `/system/health` |
| Hesap güvenliği | `/security`, `/security/totp` | `/auth/password`, `/auth/totp/*`, `/auth/sessions*` |
| CSV | `/export/:kind` | `/export/managers|subscriptions|audit` |

Eski adresler 301 ile yönlenir: `/growth` → `/subscriptions`, `/reports/dekonts` → `/ops/dekonts`, `/reports/residents` → `/search`, `/users` → `/customers`.

## 6. Güvenlik ve KVKK

- Ayrı `ADMIN_JWT_SECRET`, giriş limiti, hesap kilidi, opsiyonel IP allowlist; TOTP anahtarları AES-256-GCM ile şifreli (`ADMIN_TOTP_ENC_KEY` ya da `ADMIN_JWT_SECRET`'tan türetilir).
- Listelerde PII maskeleme (izne göre); detay görüntüleme ve her hassas işlem audit'e yazılır.
- Admin-initiated soft delete (`forceManager` override ile).
- CSRF: double-submit token (`admin_csrf` çerezi + formlarda gizli `_csrf` alanı, fetch'te `X-CSRF-Token`); eşleşmeyen POST 403. Yeni her `method="post"` form `<input type="hidden" name="_csrf" value="<%= csrfToken %>">` içermeli [SEC-11]. Kontrol: `cd adminpanel && node --test tests/*.test.js`
- Çerezler üretimde `Secure` (HTTP üzerinden erişiliyorsa `ADMIN_COOKIE_SECURE=false`). CSP yalnız `self` betik kaynağına izin verir; `unsafe-inline`/`unsafe-eval` Alpine için kalır.
- `next` parametresi yalnız panel içi yollara yönlendirir (açık yönlendirme yok).
- İstemci IP'si: panel tarayıcının IP'sini API'ye `X-Forwarded-For` ile iletir (`apiClient.js` `clientContext`). API'yi çağıran yeni kod `api(req, …)` kullanmalı; yoksa limitler ve oturum listesi yanlış IP görür (`tests/client-ip.test.js`).
- Giriş limiti: IP + hesap başına 15 dk'da 5, IP başına toplam 30 hatalı deneme.
- Web panelinden DB **geri yükleme yok**: SSH `backend/scripts/restore-db.sh`

## 7. Performans

- Tüm listeler pagination (default 25)
- DAU/MAU: `UserActivityDaily` + gece aggregation job
- Dashboard KPI cache (5dk, v1 in-memory)

## 8. Deploy

- **API:** `bash backend/scripts/deploy.sh` (admin route'ları dahil; PM2 `aidapanel-api`)
- **UI:** `bash adminpanel/scripts/deploy.sh` → `/home/aidatpanel-admin/htdocs/admin.aidatpanel.com`
  - PM2 süreç: `aidat-admin` (kullanıcı `aidatpanel-admin`, canlıda port 4250; kod varsayılanı 4300)
  - Config: `adminpanel/scripts/deploy.config.example.json` → `deploy.local.json`
  - `.env` üzerine yazılmaz; log: `bash adminpanel/scripts/deploy.sh --logs`
- **Env (panel):** `ADMIN_API_BASE`, `ADMIN_PORT`, `ADMIN_COOKIE_SECURE`. **Env (backend):** `ADMIN_JWT_SECRET`, `ADMIN_PANEL_URL`, `ADMIN_TOTP_ENC_KEY`, `ADMIN_PLAN_PRICES_TRY`, `ADMIN_BACKUP_DIR`
- AI kuralı: kök `CLAUDE.md` (Deploy) — deploy yalnızca insan çalıştırır — `adminpanel/` değişince deploy zorunlu

## 9. Kapsam Dışı (v1)

- Web'den DB restore
- Telegram bot
- RevenueCat REST sync (opsiyonel, sonraki sürüm)

## 10. Faz Checklist (FAZ 0–F)

- [x] FAZ 0: Responsive tasarım sistemi
- [x] FAZ A: AdminUser, auth, dashboard shell
- [x] FAZ B: Üye yönetimi, KVKK
- [x] FAZ C: Abonelik, promo, district
- [x] FAZ D: Dekont/sakin raporları
- [x] FAZ E: DAU/MAU, admin bildirimleri
- [x] FAZ F: Yedekleme, Jest/Playwright, dokümantasyon
- [x] FAZ G (2026-12-16): Çoklu yönetici (4 rol, davet, TOTP, oturumlar, kilit), genel bakış istatistikleri, yeniden tasarım (ADM-01..04)
