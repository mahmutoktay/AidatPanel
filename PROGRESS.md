# İlerleme

> Her oturumda otomatik okunur (CLAUDE.md içinden). Kısa tut: 80 satırı geçerse eski günlük kayıtlarını `docs/progress-arsiv.md`'ye taşı.

**Son güncelleme:** 2026-12-11 · **Dal:** `claude/denetim-20261211`

## Şu an

/proje-denetim tamamlanıyor. Durum:
- Denetim raporu hazır: `docs/AUDIT.md` (98 bulgu: 3 P0, 24 P1).
- Cursor dönemi dokümanları taşındı.
- Köklü olmayan P0–P1 düzeltmeleri bu dalda yapılıyor.
- Play iç test hedefi, FAZ 7 kapsamında.

## Sıradaki işler

Öncelik sırasıyla; ID'ler `docs/AUDIT.md`'deki bulgulara karşılık gelir.

1. SEC-01, ARC-01, ARC-02 (P0) → SEC-02, SEC-03, SEC-08, ARC-03, DEP-03, DEP-01, TST-01, TST-02, UX-01 (P1, köklü değil)
2. TST-03/TST-04: para ve yetki çekirdeği testleri; banka fixture'ları (gerçek dekont örnekleri gerekiyor)
3. Onaylanan köklü işler (aşağıdaki tablo)

## Onay bekleyenler (köklü değişiklikler)

| ID | Ne | Neden | Risk / Efor | Karar |
|---|---|---|---|---|
| ARC-07 | Mobilde şikayet + kısıtlama arayüzünü geri eklemek (+ ARC-08 spec boşlukları) | Play UGC politikası; sakin gerekçeyi görmeli | orta / L | bekliyor |
| OPS-01 | Android araç zinciri: Flutter sürümünü sabitlemek veya Gradle 9.5 / AGP 9.1+ / KGP 2.4+ | Flutter 3.50 mevcut sürümleri reddediyor; AAB alınamıyor | yüksek / L | bekliyor |
| ARC-04 | Unique indeksler: `Due(apartmentId, year, month)`, `DuePayment(dekontId, dueId)` (migration) | Çift aidat / çift ödeme | orta / M | bekliyor |
| ARC-05 | Gider bölmede kuruş artığı + bölen kuralı (tüm daireler mi, sakinli mi?) | Toplamlar tutmuyor | orta / L | bekliyor |
| SEC-06 | Statik `/uploads/avatars` ve `/uploads/tickets` yollarını kaldırıp yetkili uçlar açmak | Ev içi fotoğraflar herkese açık | orta / M | bekliyor |
| SEC-07 | Hesap silmede tam anonimleştirme + dosya temizliği | KVKK / Play veri silme beyanı | orta / L | bekliyor |
| SEC-04, SEC-05 | check-identifier ad sızıntısı; `/auth/join` + davet kodu kaba kuvveti | Hesap tarama / ele geçirme | orta / M | bekliyor |
| Diğer | SEC-09/10/12/15/16, ARC-09/10/14/20–22/24/25, DEP-05/06/10/11/14, OPS-06 | bkz. AUDIT.md | — | bekliyor |

## Senin yapman gerekenler

- [ ] **Sistem Node'u bozuk:** `sudo pacman -Syu` ile `nodejs`/`simdjson` sürümlerini eşitle (`libsimdjson.so.37` eksik).
- [ ] **OPS-02:** Play Console → App signing'deki SHA-256'yı `web/.well-known/assetlinks.json`'a ekle, sonra `bash web/scripts/deploy.sh --include-well-known`. Doğrulama: `adb shell pm get-app-links com.aidatpanel.app`.
- [ ] **OPS-03:** Upload ve app-signing anahtarlarının SHA-1/256 değerlerini Firebase Android uygulamasına ekle; Play Integrity API'yi etkinleştir; yeni `google-services.json`'u indir.
- [ ] **OPS-04:** Play Console → Veri güvenliği → "Kullanıcılar veri silme talep edebilir" = Evet.
- [ ] **OPS-05:** VPS `.env`'de `DUE_AUTO_GENERATE_ENABLED=true` ve `TICKET_RESTRICTION_JOB_ENABLED=true` olduğunu ve `AIDATPANEL_E2E`'nin tanımlı olmadığını kontrol et.
- [ ] **DEP-04:** VPS'te `node -v && npm -v`; npm 12 ise `npm approve-scripts` (prisma, @prisma/engines, sharp).
- [ ] **Deploy:** Bu daldaki backend ve adminpanel düzeltmeleri merge edildikten sonra `bash backend/scripts/deploy.sh` ve `bash adminpanel/scripts/deploy.sh`.
- [ ] **TST-04:** Her banka için 1–2 anonimleştirilmiş dekont metni (PDF ya da pdfjs çıktısı) sağla.
- [ ] **DOC-01:** Sakin girişi kodda hâlâ Firebase Phone Auth. "E-posta/şifreye geçildi" bilgisi bir plan mı, başka bir yerde mi yapıldı? Teyit et.

## Varsayımlar

- Sistem `node` bozuk olduğu için testler LM Studio'nun gömülü node v25'iyle (scratchpad PATH shim) çalıştırıldı.
- Kullanıcı "sunucuya dokunma" dediği için eski "değişiklik varsa deploy zorunlu" kuralı kaldırıldı (DECISIONS #3).
- `resources/AIDATPANEL.md` arşive gitmedi; API referansı olarak `docs/API.md`'de yaşamaya devam ediyor (DECISIONS #2).
- ARC-01 düzeltmesinde tolerans yalnızca dekont eşleşme önerisinde kalıyor. Eksik ödeme artık "kısmi" sayılıyor ve kalan tutar görünüyor. Mevcut PAID kayıtlara dokunulmadı.

## Oturum günlüğü

### 2026-12-11
- Güvenlik ayarları ve `.gitignore` (7b44cd2).
- Keşif + 5 paralel denetim → `docs/AUDIT.md`.
- CLAUDE.md (kök/backend/mobile), CONTEXT.md, README.md, docs/ yapısı; Cursor dosyaları `docs/arsiv/cursor/` altına taşındı.
