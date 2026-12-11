# İlerleme

> Her oturumda otomatik okunur (CLAUDE.md içinden). Kısa tut: 80 satırı geçerse eski günlük kayıtlarını `docs/progress-arsiv.md`'ye taşı.

**Son güncelleme:** 2026-12-11 · **Dal:** `claude/denetim-20261211` (merge edilmedi, push yok)

## Şu an

/proje-denetim tamamlandı. `docs/AUDIT.md`'deki 100 bulgudan 25'i düzeltildi: P0'ların hepsi ve P1'lerden 12'si. Hepsi testli, iki bağımsız doğrulamadan geçti. Backend 178/178, mobil 29/29 test geçiyor, analyze temiz. Dal merge ve deploy bekliyor. Köklü işler için kararlar alındı (DECISIONS #5). Onaylanan 11 grubun uygulamasına başlanmadı; ARC-05 için kullanıcıdan bölen kuralı bekleniyor.

## Sıradaki işler

1. **OPS-01 (onaylı):** Mevcut Gradle 8.14 / AGP 8.13.2 / KGP 2.2.20'yi kabul eden en yeni Flutter stable sürümünü bul. Eşikler Flutter SDK'nın `DependencyVersionChecker.kt` dosyasında. Bu sürümü `mobile/.fvmrc` (veya `.flutter-version`) ve `.github/workflows/mobile-ci.yml` içinde `flutter-version` olarak sabitle; `mobile/CLAUDE.md` komutlarına ekle. AAB derlemesini kullanıcı çalıştırır (imzalama gizli bilgi gerektirir).
2. Onaylanan diğer köklü işler, sırasıyla: ARC-07 → SEC-06/SEC-07 → ARC-04 (önce mükerrer kayıt raporu) → ARC-21/14 → SEC-04/05 → SEC-10/12/16 → ARC-22 → DEP-05/01. ARC-05 için kullanıcıdan bölen kuralı bekleniyor.
3. Köklü olmayan açık P1'ler: ARC-06 (raporlarda tahsilat `DuePayment`'tan), DEP-02 (sharp/file-type; DEP-04'ten sonra, yükleme smoke testi şart), TST-04 (banka örnekleri gelince).
4. UX-02 kalanı: cihazda görsel kontrol + diğer ekranlardaki 45 adet <14sp `fontSize`.
5. Köklü olmayan P2'ler için `/iyilestir` (ARC-11 parser, ARC-15 kuyruk kurtarma, ARC-18, SEC-11 admin CSRF, SEC-19 avatar magic-byte, UX-03..11, TST-05..10).
6. DEP-16: `.gitattributes` ile satır sonu politikası (toplu normalizasyon, ayrı commit).

## Onay bekleyenler (köklü değişiklikler)

Kararlar 2026-12-11 (DECISIONS #5). Onaylananlar uygulanacak, henüz başlanmadı.

| ID | Ne | Risk / Efor | Karar |
|---|---|---|---|
| OPS-01 | Android araç zinciri. Varsayılan: Flutter sürümünü sabitlemek (AGP 9 yükseltmesi yerine) | yüksek / L | onaylandı |
| ARC-07 (+ARC-08) | Mobilde şikayet + kısıtlama arayüzü; gerekçe zorunlu, sakine bildirim | orta / L | onaylandı |
| SEC-07 | Hesap silmede tam anonimleştirme + dosya temizliği | orta / L | onaylandı |
| SEC-06 | Statik uploads yerine yetkili uçlar (API + mobil) | orta / M | onaylandı |
| ARC-04 | Unique indeksler (migration; önce mükerrer kayıt raporu) | orta / M | onaylandı |
| ARC-05 | Gider bölmede kuruş artığı + bölen kuralı. **Açık soru:** bölen tüm daireler mi, sakinli daireler mi? | orta / L | onaylandı, kural bekleniyor |
| ARC-21, ARC-14 | Para JSON sözleşmesi tek biçim + ortak para yardımcısı | orta / M | onaylandı |
| ARC-22 | Bina silinince dosyaları diskten silmek | düşük-orta / M | onaylandı |
| SEC-04, SEC-05 | check-identifier ad sızıntısı; join/davet kodu kaba kuvvet | orta / M | onaylandı |
| SEC-10, SEC-12, SEC-16 | Admin API/limitler, gerçek istemci IP'si, env doğrulaması + ayrı admin JWT secret | orta / M | onaylandı |
| DEP-05, DEP-01 kalanı | Node 24 (CI dahil); zod 4 / uuid / file-type | orta / M | onaylandı |
| SEC-09, SEC-15 | complete-resident-join doğrulamaya bağlama; sıfırlama kodu | orta / M | onaylanmadı (şimdilik yok) |
| Diğer | ARC-09/10/20/24/25, DEP-06/10/11/14, OPS-06 | — | sorulmadı, bekliyor |

## Senin yapman gerekenler

- [ ] **Sistem Node'u bozuk:** `sudo pacman -Syu` ile `nodejs`/`simdjson` sürümlerini eşitle (`libsimdjson.so.37` eksik).
- [ ] **Merge:** `claude/denetim-20261211` dalını incele ve merge et (push/merge Claude yapmaz).
- [ ] **Deploy (merge sonrası):** `bash backend/scripts/deploy.sh` ve `bash adminpanel/scripts/deploy.sh`. Migration yok.
- [ ] **OPS-02:** Play Console → App signing SHA-256'yı `web/.well-known/assetlinks.json`'a ekle → `bash web/scripts/deploy.sh --include-well-known`. Doğrulama: `adb shell pm get-app-links com.aidatpanel.app`.
- [ ] **OPS-03:** Upload ve app-signing SHA-1/256'yı Firebase Android uygulamasına ekle; Play Integrity API'yi aç; yeni `google-services.json`.
- [ ] **OPS-04:** Play Console → Veri güvenliği → "Kullanıcılar veri silme talep edebilir" = Evet.
- [ ] **OPS-05:** VPS `.env`: `DUE_AUTO_GENERATE_ENABLED=true`, `TICKET_RESTRICTION_JOB_ENABLED=true`; `AIDATPANEL_E2E` tanımsız olmalı. İstersen `SMS_IP_RATE_LIMIT_MAX` (varsayılan 10/saat/IP).
- [ ] **DEP-04:** VPS'te `node -v && npm -v`; npm 12 ise install script onayı (prisma, @prisma/engines, sharp).
- [ ] **seed-admin:** Artık `ADMIN_SEED_PASSWORD` (≥12 karakter) zorunlu. Canlı SUPER_ADMIN eski varsayılan parolayla oluşturulduysa parolayı değiştir.
- [ ] **PM2 (ARC-16):** Düzgün kapanma için bir kez `pm2 restart aidapanel-api --kill-timeout 10000 && pm2 save` (varsayılan 1,6 sn sonra SIGKILL).
- [ ] **Cihaz testi:** DEP-03 (reCAPTCHA eklentisi) ve UX-02 (14sp etiketler) release derlemede doğrulanmalı. Derleme OPS-01'e bağlı.
- [ ] **TST-04:** Her banka için 1–2 anonimleştirilmiş dekont metni.
- [ ] **DOC-01:** Sakin girişi kodda hâlâ Firebase Phone Auth. "E-posta/şifreye geçildi" bilgisi plan mı? Teyit et.

## Varsayımlar

- Sistem `node` bozuk olduğu için testler LM Studio'nun gömülü node v25'iyle (scratchpad PATH shim) çalıştırıldı.
- "Sunucuya dokunma" talimatı nedeniyle eski "değişiklik varsa deploy zorunlu" kuralı kaldırıldı (DECISIONS #3).
- `resources/AIDATPANEL.md` arşive gitmedi, `docs/API.md` olarak yaşıyor (DECISIONS #2).
- ARC-01: tolerans yalnızca dekont eşleşme önerisinde. Eksik ödeme "kısmi" kalır. Mevcut PAID kayıtlara dokunulmadı (gerekirse ARC-21 ile).
- ARC-03: eşzamanlı ikinci işlem 409 alır ("listeyi yenileyip tekrar deneyin"). DB unique güvencesi ARC-04'te.
- SEC-08: `/auth/otp/send` için IP başına 10/saat. Aynı Wi-Fi'daki yöneticiler bu sınırı paylaşır; sakin girişi Firebase olduğu için etkilenmez.
- SEC-23: bayat dekont dosyası için GET artık kaydı silmiyor, 404 dönüyor; temizlik yeniden yüklemede yapılıyor.
- DEP-01: Prisma CLI, istemciyle aynı kalsın diye 7.8.0'da tutuldu.
- UX-02: alt gezinme ve araç çubuğu etiketleri dar ekranda kesilmek yerine `FittedBox` ile küçülüyor.

## Oturum günlüğü

### 2026-12-11
- Güvenlik ayarları ve `.gitignore` (7b44cd2); keşif + 5 paralel denetim → `docs/AUDIT.md`.
- CLAUDE.md (kök/backend/mobile), CONTEXT.md, DECISIONS.md, README; Cursor dosyaları `docs/arsiv/cursor/` (f8d233a).
- Düzeltmeler (68ccddb..710168c): SEC-01/02/03/08/14/17/20/22/23, ARC-01/02/03/16/26, TST-01/02/03, DEP-01/03/07/15, UX-01/02/04, DOC-03.
- Python yamaları 8 CRLF dosyayı LF'e çevirmişti; 3793fb6 ile geri alındı (DEP-16).
- Doğrulama sonrası ekler: ARC-03 devamı (3894f51), ARC-26 (4b60ab4), SEC-22 (068758e), ARC-16 (21b7465), SEC-23 + TST-03 dekont erişimi (bkz. log), ARC-02 uç durumları (e436a54).
- Kullanıcı köklü işleri onayladı (SEC-09/15 hariç) → DECISIONS #5 (cd50ea0, 6a3b66e).
