# İlerleme

> Her oturumda otomatik okunur (CLAUDE.md içinden). Kısa tut: 80 satırı geçerse eski günlük kayıtlarını `docs/progress-arsiv.md`'ye taşı.

**Son güncelleme:** 2026-12-11 · **Dal:** `claude/denetim-20261211` (merge edilmedi, push yok)

## Şu an

/proje-denetim bitti, köklü değişiklikler onay bekliyor.
- Rapor: `docs/AUDIT.md`, 100 bulgu. P0'ların 3'ü de düzeltildi; P1'de 25 bulgunun 12'si düzeltildi, 8'i onay bekliyor.
- Bu dalda 25 bulgu düzeltildi ve test edildi: backend 36 suite / 178 test, mobil 29 test, analyze temiz.
- İki ajan doğrulaması yapıldı. Bulduğu eksikler (ARC-03 devamı, ARC-26, SEC-22/23 ve ARC-16 ekleri, TST-03 dekont erişimi) kapatıldı.

## Sıradaki işler

1. Onaylanan köklü işler (aşağıdaki tablo). Play iç test için önce OPS-01 ve ARC-07 lazım.
2. Köklü olmayan açık P1'ler: ARC-06 (raporlarda tahsilat `DuePayment`'tan), DEP-02 (sharp/file-type; DEP-04'ten sonra, yükleme smoke testi şart), TST-04 (banka örnekleri gelince).
3. UX-02 kalanı: cihazda görsel kontrol + diğer ekranlardaki 45 adet <14sp `fontSize`.
4. Köklü olmayan P2'ler için `/iyilestir` (ARC-11 parser, ARC-15 kuyruk kurtarma, ARC-18, SEC-11 admin CSRF, SEC-19 avatar magic-byte, UX-03..11, TST-05..10).
5. DEP-16: `.gitattributes` ile satır sonu politikası (toplu normalizasyon, ayrı commit).

## Onay bekleyenler (köklü değişiklikler)

| ID | Ne | Neden | Risk / Efor | Karar |
|---|---|---|---|---|
| OPS-01 | Android araç zinciri: Flutter sürümünü sabitlemek veya Gradle 9.x / AGP 9.1+ / KGP 2.4+ | Yerel Flutter 3.50 mevcut sürümleri reddediyor; AAB alınamıyor | yüksek / L | bekliyor |
| ARC-07 | Mobilde şikayet + kısıtlama arayüzünü geri eklemek (+ ARC-08) | Play UGC politikası; sakin gerekçeyi görmeli | orta / L | bekliyor |
| ARC-04 | Unique indeksler `Due(apartmentId, year, month)`, `DuePayment(dekontId, dueId)` (migration) | Çift aidat / çift ödeme için DB güvencesi | orta / M | bekliyor |
| ARC-05 | Gider bölmede kuruş artığı + bölen kuralı (tüm daireler mi, sakinli mi?) | Toplamlar tutmuyor | orta / L | bekliyor |
| SEC-06 | Statik `/uploads/avatars` ve `/uploads/tickets` yerine yetkili uçlar | Ev içi fotoğraflar herkese açık | orta / M | bekliyor |
| SEC-07 | Hesap silmede tam anonimleştirme + dosya temizliği | KVKK / Play veri silme beyanı | orta / L | bekliyor |
| SEC-04, SEC-05 | check-identifier ad sızıntısı; `/auth/join` + davet kodu kaba kuvveti | Hesap tarama / ele geçirme | orta / M | bekliyor |
| DEP-01 kalanı, DEP-05 | zod 4, uuid, file-type kırıcı yükseltmeleri; Node 24 | 19 açık (7 high) kaldı | orta / M | bekliyor |
| Diğer | SEC-09/10/12/15/16, ARC-09/10/14/20–22/24/25, DEP-06/10/11/14, OPS-06 | bkz. AUDIT.md | — | bekliyor |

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
