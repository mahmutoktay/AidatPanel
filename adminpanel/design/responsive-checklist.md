# Admin Panel — Responsive Onay Kapısı

Her ekran aşağıdaki viewport genişliklerinde doğrulanmalıdır:

| Viewport | Cihaz örneği |
| -------- | ------------ |
| 320px    | iPhone SE    |
| 480px    | Küçük telefon |
| 768px    | iPad         |
| 1024px   | iPad landscape |
| 1440px   | Desktop      |

## Referans ekranlar

### 1. Login
- [ ] Form mobilde tam genişlik
- [ ] Desktop'ta (≥960px) solda lacivert tanıtım paneli, sağda kart (max-width 400px)
- [ ] Buton min 44px yükseklik

### 2. Dashboard
- [ ] Gösterge şeridi otomatik sütun (min 180px)
- [ ] Kenar menüsü: 1100px altında çekmece, üstünde sabit
- [ ] Açık ve koyu temada okunur
- [ ] Grafik container responsive yükseklik

### 3. Liste sayfası (üyeler)
- [ ] lg+ tablo görünümü
- [ ] &lt; lg kart satır görünümü
- [ ] Filtreler satır sonuna kayar, URL'de kalır

### 4. Detay / modal
- [ ] Mobilde tam ekran sheet
- [ ] md+ modal veya yan panel

## Genel kurallar
- [ ] Yatay sayfa scroll yok (tablo container hariç)
- [ ] Escape ile drawer kapanır
- [ ] `prefers-reduced-motion` desteklenir
