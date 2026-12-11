# Kararlar

> Kısa karar kayıtları (ADR). En yeni en üstte. Bir karar değişirse eskisini silme, "Yerini aldı: #N" ekle.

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
