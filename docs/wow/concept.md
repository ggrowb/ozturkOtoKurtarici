# Creative Direction — "KIRMIZI HAT / GECE OTOBANI"

## World
Bursa’nın gece otoyolu ve şehir içi çevre yolları: koyu asfalt zemin (`#0E0F12` / `#14161A`), yüksek görünürlüklü yarış kırmızısı acil destek hattı (`#E2231A` / `#B7241D`), uyarı tepe lambası kehribarı (`#F5A623`) ve okunaklı kırık beyaz tipografi (`#F4F2EE`).

## Feeling
Acil bir anda yolda kalan sürücüye panik yerine mutlak kontrol, netlik ve hız hissi vermek: açılış ekranında bekleten preloader yok, telefon numarası (`0538 380 71 95`) ilk karede dev bir gerçek `<a href="tel:+905383807195">` bağlantısı olarak hazır.

## Signature Moment
- **Tam ekran Hero & Kırmızı Hız Şeridi:** Gerçek Öztürk Oto Kurtarıcı kayar kasa çekici fotoğrafı üzerinde sinematik asfalt geçişi, eğik kırmızı hız bandı ve dev italik **Barlow Condensed** tipografi (`YOLDA MI KALDINIZ?`).
- **Scroll ile Çizilen Kırmızı Rota Hattı (`RouteSpine`):** Masaüstünde sayfa bölümlerini otoyol güzergâhı gibi birbirine bağlayan GSAP ScrollTrigger `strokeDashoffset` çizgisi.
- **13 İlçe Otoyol Bandı (`HighwayTicker`):** Scroll hızıyla hafifçe eğilen otoyol bariyeri şeridi; tıklanan ilçe, doğrudan aşağıdaki **WhatsApp Mesaj Oluşturucu**'ya aktarılır.

## Set Pieces
1. **Yapışkan Minimal Üst Çubuk:** Gerçek Öztürk logosu (koyu asfalt üstünde yüksek kontrastlı plaka çerçevesinde) ve sabit kırmızı arama düğmesi.
2. **6 Şeritli Otoyol Çıkışı Hizmet Kartları (`HAT 01`–`HAT 06`):** Oto çekici, yol yardımı, kaza kurtarma, otoban/şehirlerarası, hafif ticari & ağır vasıta, vinçli kurtarma.
3. **Etkileşimli "Durumunu Seç → WhatsApp Mesajı Oluştur" Paneli:** Sahte form veya sunucu yok; arıza/kaza/lastik/akü/yakıt/otoban/vinç + ilçe + araç sınıfı seçimiyle canlı `wa.me/905383807195` bağlantısı.
4. **Erişilebilir Araç Sınıfı Sekmeleri (`VehicleTabs`):** Klavye destekli WAI-ARIA `tablist` (Binek, Hafif Ticari, Ağır Vasıta, Vinçli Kurtarma) + teknik siluet çizimleri.
5. **Şehirlerarası Otoyol Mesafe Levhaları (`Corridors`):** Bursa → İstanbul, Bursa → Ankara, Bursa → Çevre İller.
6. **Saha Galerisi & Hakkımızda (`AboutGallery`):** Yalnızca 3 benzersiz gerçek araç fotoğrafı, kırmızı tonlu duotone → doğal renk hover geçişi ve yerel `<dialog>` büyütme penceresi.
7. **Sürücü Dili SSS (`FaqSection`) + Sabit Mobil Alt Bar (`MobileDock`).**

## Motion Personality
- GSAP + ScrollTrigger + Lenis ile akıcı ama abartısız otoyol ritmi.
- `prefers-reduced-motion: reduce` aktifken tüm içerik statik olarak `opacity: 1` görünür, rota çizgisi tam çizili gelir, marquee düzenli sarmalanmış ızgaraya döner.
- Sadece GPU dostu `transform`, `opacity` ve `strokeDashoffset` animasyonları kullanılır.

## Material & Typography
- **Display:** `Barlow Condensed` (700/800/900 italic)
- **Body:** `Manrope` (400–800, kusursuz Türkçe karakter desteği)
- **Dispatch Mono:** `JetBrains Mono` (400/500/600)
- **Texture:** Harici PNG indirmeyen hafif satır içi SVG film greni + ince taktiksel sınır çizgileri.

## Honest Data Note
Tüm işletme verileri yalnızca `https://bursa-oto-kurtarma.com.tr` üzerinden doğrulanan gerçek bilgilerden (`src/data/business.ts`) üretilmiştir:
- **Kullanılmadı:** Doğrulanmamış Google yıldız/puan/yorum sayısı, uydurma müşteri yorumları, doğrulanmamış sayaçlar (`8000+`, `15+`, `10+ yıl`), sahte canlı ETA/harita, kırık `#` sosyal bağlantıları, sigorta marka adları veya uydurma sokak adresi.
- **Kullanıldı:** `Öztürk Oto Kurtarıcı`, `0538 380 71 95`, `bursaotokurtarma0990@gmail.com`, `Yıldırım, Bursa`, `7/24`, Bursa'nın 13 ilçesi, 6 hizmet, şehirlerarası koridorlar ve sigorta anlaşması notu.
