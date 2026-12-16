# AidatPanel — Tasarım, İşlev ve Akış Kuralları

Bu doküman, mobil uygulama genelinde tutarlılığı sağlamak için belirlenen kuralları içerir.
Bölüm 1 işlev ve akış kurallarıdır (14 madde); Bölüm 2 tasarım sistemidir (renk, tipografi, boyut, animasyon).
Bir ekran incelenirken modül modül çalışılır: önce ihlaller dosya:satır ile listelenir, sonra düzeltilir.

# Bölüm 1 — İşlev ve Akış Kuralları

## 1. Veri Tekrarını Önle
- Aynı istatistik/bilgi (tahsilat oranı, daire sayısı, aidat tutarı vb.) birden fazla 
  ekranda tam detaylı şekilde TEKRARLANMAZ. Her bilginin bir "ana" gösterim yeri vardır 
  (örn. detay sayfası), liste/özet ekranlarda sadece minimal bir işaretçi bulunur.
- Liste kartları (bina, daire, işlem vb.) sadece tanımlayıcı bilgi içerir (isim, adres, 
  tutar). Detaylı istatistikler (tahsilat oranı, progress bar, "X/Y ödedi" gibi) SADECE 
  ilgili detay sayfasında/modalinde gösterilir.

## 2. Durum Bilgisi Her Zaman Otomatik Hesaplanır
- Aidat durumu (Ödendi / Bekliyor / Gecikmiş) elle set edilemez. "Gecikmiş" durumu 
  SADECE son ödeme tarihi + ödeme kaydına göre otomatik hesaplanır.
- Yöneticinin elle yapabileceği TEK aksiyon: bir kaydı "Ödendi" olarak işaretlemek 
  (dekont onayı veya elden ödeme manuel girişi).

## 3. Aksiyonlar İçin 3 Nokta Menüsü Kullanılmaz
- Sayfa/bina/kayıt bazlı aksiyonlar (Düzenle, Sil, Rapor İndir, Çoklu Seç vb.) 3 nokta 
  (overflow) menüsü yerine SABİT ALT ARAÇ ÇUBUĞU (bottom toolbar) içinde yer alır.
- Kayıt bazlı hızlı aksiyonlar (örn. ödeme alma) için TIKLA (detay modalı aç) + 
  KAYDIR (swipe, doğrudan aksiyon) ikisi birden desteklenir, aynı alt akışı kullanır.

## 4. Boş Daireler Tahsilat İstatistiklerine Dahil Edilmez
- Sakin atanmamış (boş) daireler için aidat kaydı OLUŞTURULMAZ.
- Boş daireler; aidat listelerinde, "Bekliyor/Gecikmiş" sayılarında, toplam 
  tutarlarda ve tahsilat oranı hesaplarında YER ALMAZ.
- Boş daire kartlarında sadece "Boş / Sakin atanmadı" durumu ve "Davet Et" aksiyonu 
  gösterilir, tahsilat/bakiye bilgisi gösterilmez.

## 5. Standart Özet Kartı: Bankacılık Tarzı
- Portföy/bina geneli özet gösterimlerinde standart format: "Toplanan / Beklenen" 
  tutar (büyük/bold + soluk), altında ince progress bar, altında gecikmiş sayısı 
  (kırmızı, minimal).
- Çok kutulu (3-6 kutulu) istatistik gridleri KULLANILMAZ, yerine bu tek kart 
  formatı kullanılır.
- İstisna: Aidatlar sekmesindeki Ödendi/Bekliyor/Gecikmiş 3'lü kartlar, aynı zamanda 
  TIKLANABİLİR HIZLI FİLTRE görevi görür (bkz. madde 9), bu nedenle korunur.

## 6. Bina/Site Seçimi: Aranabilir + Gruplu Bottom Sheet
- Bina/site seçici, basit dropdown yerine arama kutulu, siteler altında binaların 
  gruplandığı (collapsible), bağımsız binaların ayrı bölümde listelendiği bir 
  bottom sheet olarak tasarlanır.

## 7. Görünüm Modu Geçişleri: Segmented Pill Tab
- "Binalar / Siteler" gibi iki görünüm modu arasında geçiş dropdown İLE DEĞİL, 
  dolgulu (filled/pill) segmented tab control ile yapılır.

## 8. Ortak Bileşenler, Kod Tekrarı Yok
- Aynı görsel öğe (işlem/ödeme satırı, sayı grid seçici, step indicator vb.) birden 
  fazla ekranda kullanılıyorsa, TEK bir reusable widget olarak yazılır ve her yerde 
  aynısı kullanılır. Kopyala-yapıştır ile çoğaltılan varyantlar kabul edilmez.
- Aynı veri (örn. bir ödeme kaydı) farklı ekranlarda farklı alan setleriyle 
  gösterilmez — hangi ekranda gösterilirse gösterilsin aynı bilgi seti/aynı bileşen 
  kullanılır (ekrana özgü gizlenmesi gereken alanlar hariç, örn. sakin bazlı 
  listede isim tekrar gösterilmez çünkü zaten başlıkta var).

## 9. Sayı Girişleri: Grid Seçim
- Kat sayısı, daire sayısı gibi küçük aralıklı sayısal girişler klavye ile 
  YAZDIRILMAZ. Bunun yerine grid halinde seçenekler sunulur (örn. 1-15 arası), 
  bir değere tıklanınca otomatik ilerlenir. "Daha Fazla" seçeneği ile aralık 
  dışı manuel giriş desteklenir.

## 10. Wizard/Adım Adım Formlar
- Çok alanlı formlar (bina ekleme, site ekleme vb.) tek sayfa yerine adım adım 
  ilerleyen bir yapıda olur. Her adımda tek bir soru/alan grubu bulunur. Seçime 
  dayalı adımlarda (grid seçim gibi) seçim yapılır yapılmaz otomatik ilerlenir, 
  ekstra onay butonu istenmez.

## 11. Ekranlar Arası Bağlam (Context) Korunur
- Bir ekrandan başka bir ekrana geçişte (örn. Ana Sayfa'da seçili bina → Aidat 
  İşlem Geçmişi), mevcut seçim/bağlam parametre olarak taşınır. Hedef ekran kendi 
  başına farklı bir varsayılan (örn. alfabetik ilk öğe) SEÇMEZ.
- Alt ekranlarda yapılan geçici değişiklikler (örn. bina filtresini değiştirme) 
  üst ekranın durumunu ETKİLEMEZ (tek yönlü veri akışı).

## 12. Metin/Etiket Netliği
- Belirsiz, çift anlamlı veya teknik jargon içeren etiketler sadeleştirilir 
  (örn. "Hesap Sahibi / Alıcı Unvanı" → "Alıcı Adı"). Yeni bir ekran/form 
  yazılırken veya mevcut biri düzenlenirken bu tür ifadeler taranır ve 
  uygulanmadan önce raporlanır.

## 13. Buton Durum Geri Bildirimleri Layout Kaymasına Sebep Olmaz
- Buton metni/ikonu geçici olarak değiştiğinde (örn. "Kopyala" → "Kopyalandı" + 
  tik ikonu), buton genişliği SABİT kalır, geçiş yumuşak animasyonla olur, belirli 
  bir süre sonra otomatik eski haline döner.

## 14. Hint/Placeholder Metinleri Bağlama Uygun Olmalı
- Form alanlarındaki örnek/hint metinleri (placeholder), o alanın gerçek 
  kullanım bağlamına uygun olmalı. Örneğin bir alan tüm kullanıcılar için 
  ortak/sabit bir değer alacaksa, hint kişiye özel bir örnek İÇERMEMELİ 
  (örn. 'Daire 5' gibi tek bir sakine özel bir örnek, paylaşılan/sabit bir 
  alan için yanıltıcıdır).
- Yeni bir form alanı eklenirken veya mevcut biri düzenlenirken, hint 
  metninin alanın gerçek davranışını (sabit mi, kişiye özel mi, şablon mu) 
  doğru yansıttığı kontrol edilmeli.

---

---

# Bölüm 2 — Tasarım Sistemi (token'lar ve bileşen kuralları)

> Eskiden `resources/AIDATPANEL.md` içindeydi; 2026-12-11'de buraya taşındı. Kod kaynağı: `mobile/lib/core/theme/`.


## Hedef Kitle ve Tasarım Felsefesi

AidatPanel kullanıcılarının önemli bir kısmı **50+ yaş** grubundadır (apartman yöneticileri çoğunlukla emekli veya orta-üst yaş erkekler, sakinlerin büyük kısmı da bu yaş grubundadır). Tasarımın her kararı bu gerçeği gözetmelidir.

**Temel ilke:** Sade, güvenilir, net. Şova gerek yok — işlevsellik ön planda.

---

## Renk Paleti

Kaynak: logo lacivert (`#082860`) + turuncu (`#F86000`) — logo biraz daha önde;
slate nötrler harmanlanır. Token’lar:
`mobile/lib/core/theme/app_color_palette.dart` → `AppColors`.

**Kural:** `ink` / gövde metni asla dolgu değildir. CTA dolgusu = `action`.

```dart
// Sabit marka
brandNavy     = Color(0xFF082860); // Logo lacivert
brandNavyLift = Color(0xFF0B2F6B); // UI lacivert
brandOrange   = Color(0xFFF86000); // Logo turuncu

// Semantik — açık
brand / primary = brandNavyLift;     // ikon, link, outline
ink / textPrimary = Color(0xFF0F172A);
action          = brandNavyLift;     // CTA / FAB
onAction        = Color(0xFFFFFFFF);
accent          = brandOrange;

// Semantik — koyu
brand / primary = Color(0xFF8BA3C7); // lacivert tint (marka hissi)
ink / textPrimary = Color(0xFFE8EEF8);
action          = brandOrange;       // CTA / FAB
onAction        = Color(0xFFFFFFFF);
accent          = brandOrange;

// Semantik durum (tema bağımsız)
success = Color(0xFF16A34A);
error   = Color(0xFFDC2626);
warning = Color(0xFFF59E0B); // amber; accent’ten ayrı
info    = Color(0xFF2563EB);

// Nötrler — açık
background = #F8FAFC · surface = #FFFFFF · fill = #EEF2F7
dashboardBackground = #F3F5F9 · border = #E2E8F0

// Nötrler — koyu (lacivert-siyah)
dashboardBackground #0A101C · surface #121A2A · fill #1A2438 · border #2A3548
```

---

## Tipografi

```dart
// core/theme/app_typography.dart
// Kullanılan font: "Nunito" (Google Fonts)
// Seçim gerekçesi: Yuvarlak hatları sayesinde sıcak ve okunabilir,
// yaşlı kullanıcılar için Inter/Roboto'dan daha az yorucu.

class AppTypography {
  static const fontFamily = 'Nunito';

  // Başlıklar
  static const h1 = TextStyle(fontSize: 28, fontWeight: FontWeight.w700, height: 1.3);
  static const h2 = TextStyle(fontSize: 22, fontWeight: FontWeight.w700, height: 1.3);
  static const h3 = TextStyle(fontSize: 18, fontWeight: FontWeight.w600, height: 1.4);

  // Gövde metni — MİNİMUM 16sp, asla altına inme
  static const body1 = TextStyle(fontSize: 16, fontWeight: FontWeight.w400, height: 1.6);
  static const body2 = TextStyle(fontSize: 16, fontWeight: FontWeight.w600, height: 1.6);

  // Etiket ve küçük metinler — 14sp alt sınır
  static const label = TextStyle(fontSize: 14, fontWeight: FontWeight.w600, height: 1.4);
  static const caption = TextStyle(fontSize: 14, fontWeight: FontWeight.w400, height: 1.4);

  // Buton metni
  static const button = TextStyle(fontSize: 17, fontWeight: FontWeight.w700, letterSpacing: 0.2);
}
```

**Kritik kural:** `textScaleFactor` hiçbir yerde kısıtlanmamalı. Kullanıcı sistem fontunu büyüttüyse uygulama buna saygı göstermeli.

---

## Dokunma Alanları ve Boyutlar

```dart
// Minimum dokunma alanı: 48x48dp (Google Material standardı)
// Yaşlı kullanıcılar için ideal: 56x56dp+

class AppSizes {
  // Buton yükseklikleri
  static const buttonHeightPrimary   = 56.0; // Ana aksiyon butonu
  static const buttonHeightSecondary = 48.0; // İkincil buton

  // İkon + dokunma alanı
  static const iconTouchTarget = 48.0; // İkon etrafında minimum alan
  static const iconSize        = 24.0; // İkon boyutu

  // Boşluklar
  static const spacingXS  = 4.0;
  static const spacingS   = 8.0;
  static const spacingM   = 16.0;
  static const spacingL   = 24.0;
  static const spacingXL  = 32.0;
  static const spacingXXL = 48.0;

  // Kart ve köşe
  static const cardRadius   = 12.0;
  static const buttonRadius = 10.0;
  static const inputRadius  = 10.0;

  // Liste öğesi yüksekliği (kolay tıklanabilir)
  static const listItemHeight = 72.0;
}
```

---

## Buton Stilleri

```dart
// Birincil buton — tam genişlik, belirgin
ElevatedButton(
  style: ElevatedButton.styleFrom(
    backgroundColor: AppColors.primary,
    foregroundColor: Colors.white,
    minimumSize: const Size(double.infinity, 56),
    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
    textStyle: AppTypography.button,
    elevation: 0,
  ),
)

// Aksiyon butonu (Ödendi işaretle, Davet kodu üret vb.)
ElevatedButton(
  style: ElevatedButton.styleFrom(
    backgroundColor: AppColors.accent,
    foregroundColor: Colors.white,
    minimumSize: const Size(double.infinity, 56),
    ...
  ),
)
```

---

## Navigasyon

**Her zaman BottomNavigationBar kullan — hamburger menü yasak.**

```dart
// Yönetici tab'ları
// 1. Ana Sayfa (Apartments overview)
// 2. Aidat
// 3. Giderler
// 4. Bildirimler
// 5. Profil

// Sakin tab'ları
// 1. Aidatlarım
// 2. Taleplerim
// 3. Bildirimler
// 4. Profil

// Her tab: ikon + yazı birlikte gösterilmeli, sadece ikon yok
BottomNavigationBarItem(
  icon: Icon(Icons.home_outlined),
  activeIcon: Icon(Icons.home),
  label: 'Ana Sayfa', // Yazı her zaman görünür
)
```

---

## Dil Kuralları (UI Metinleri)

```
✅ DOĞRU                         ❌ YANLIŞ
"Aidat Ekle"                     "Add Due"
"Ödendi İşaretle"                "Mark as Paid"
"Geri Dön"                       "Navigate Back"
"Telefon numarası hatalı"        "Error 422: Validation failed"
"Bu işlemi geri alamazsınız"     "This action is irreversible"
"Emin misiniz?"                  "Confirm action?"
"Yükleniyor..."                  "Loading..."  ← bu kabul edilebilir
```

**Kural:** Dashboard, sync, toggle, payload, cache gibi teknik terimler UI'da asla görünmemeli.

**Toast / anlık bildirim:** Kısa tek cümle; başarıda «başarıyla» kalıbı kullanılır; hata mesajlarında teknik jargon yok (Firebase Console, API, Downloads vb.).

---

## Geri Dönülemez İşlemler — Onay Dialog'u

Her silme, ödendi işaretleme ve toplu işlem için zorunlu:

```dart
showDialog(
  context: context,
  builder: (_) => AlertDialog(
    title: const Text('Emin misiniz?', style: AppTypography.h3),
    content: const Text(
      'Bu daireyi silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.',
      style: AppTypography.body1,
    ),
    actions: [
      TextButton(
        onPressed: () => Navigator.pop(context),
        child: const Text('İptal', style: TextStyle(fontSize: 16)),
      ),
      ElevatedButton(
        onPressed: () { /* işlemi yap */ },
        style: ElevatedButton.styleFrom(backgroundColor: AppColors.error),
        child: const Text('Sil', style: TextStyle(fontSize: 16)),
      ),
    ],
  ),
);
```

---

## Durum Göstergeleri (Aidat Durumu)

```dart
// Aidat durumu badge'leri — renk + yazı birlikte, sadece renk yok
Widget _buildStatusBadge(DueStatus status) {
  final config = {
    DueStatus.paid:    ('Ödendi',    AppColors.success,   AppColors.successBg),
    DueStatus.pending: ('Bekliyor',  AppColors.warning,   AppColors.warningBg),
    DueStatus.overdue: ('Gecikmiş',  AppColors.error,     AppColors.errorBg),
    DueStatus.waived:  ('Muaf',      AppColors.textSecondary, AppColors.border),
  }[status]!;

  return Container(
    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
    decoration: BoxDecoration(
      color: config.$3,
      borderRadius: BorderRadius.circular(20),
    ),
    child: Text(config.$1,
      style: AppTypography.label.copyWith(color: config.$2)),
  );
}
```

---

## Animasyon Kuralları

```dart
// Geçiş süresi: hızlı ve sade
const Duration kAnimDuration = Duration(milliseconds: 200);
const Curve kAnimCurve = Curves.easeInOut;

// PageTransition: slide — sola/sağa, yukarı/aşağı yok
// Loading state: CircularProgressIndicator (primary renkte)
// Skeleton loading: shimmer paketi ile (kart placeholder)

// YASAK:
// - Lottie animasyonları (gereksiz karmaşıklık)
// - Hero animasyonları (göz yanıltıcı)
// - Bounce/elastic eğriler
// - 300ms+ süren geçişler

// İZİN / NOT:
// - Statik CustomPaint illüstrasyonlarda ui.Gradient (linear/radial) serbest.
// - İlk kurulum: splash sonrası `/welcome` (5 sayfalık PageView); tamamlanınca
//   SecureStorage `onboarding_completed` = true → `/login` (rol seçimi).
//   Gradyan sabitleri: `core/theme/illustration_gradients.dart`.
```

---

## Erişilebilirlik Kontrol Listesi

Her ekran tamamlanmadan önce şunlar kontrol edilmeli:

- [ ] Tüm metinler minimum 16sp
- [ ] Kontrast oranı 4.5:1+ (WCAG AA) — koyu arka plan üzerine açık metin veya tersi
- [ ] Tüm butonlar minimum 48dp yükseklik
- [ ] Her buton/ikonun `Semantics` label'ı var
- [ ] `textScaleFactor` hiçbir yerde kısıtlanmıyor
- [ ] Hata mesajları Türkçe ve anlaşılır
- [ ] Geri dönülemez işlemler onay dialog'u içeriyor
- [ ] Her tab'da ikon + yazı birlikte görünüyor

---

