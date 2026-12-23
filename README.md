# Öztürk Oto Kurtarıcı — Bursa 7/24 Oto Çekici & Yol Yardımı (GrowB Demo)

Yıldırım, Bursa merkezli **Öztürk Oto Kurtarıcı** için hazırlanmış Astro + Vite satış önizleme demosu (**"Kırmızı Hat / Gece Otobanı"** konsepti).

## Canlı Önizleme
- **GitHub Pages:** `https://ggrowb.github.io/ozturkOtoKurtarici/`
- **Arama Motoru Politikası:** Satış önizleme demosu olduğu için `noindex, nofollow` ve `robots.txt` (`Disallow: /`) ile yapılandırılmıştır.

## Teknoloji Yığını
- [Astro 5](https://astro.build/) (statik üretim, sıfır gereksiz runtime)
- [GSAP 3 + ScrollTrigger](https://gsap.com/) & [Lenis](https://lenis.darkroom.engineering/) (`prefers-reduced-motion` uyumlu)
- TypeScript + özel CSS tasarım tokenları (`src/styles/global.css`)
- Tüm doğrulanmış işletme verileri tek kaynakta: [`src/data/business.ts`](src/data/business.ts)

## Yerel Geliştirme ve Derleme

```bash
npm install
npm run dev
```

GitHub Pages alt yol (`BASE_PATH=/ozturkOtoKurtarici`) ile üretim derlemesi:

```bash
BASE_PATH=/ozturkOtoKurtarici npm run build
```

TypeScript ve Astro şablon kontrolü:

```bash
npm run check
```

## Dağıtım
`main` dalına yapılan her push işlemi `.github/workflows/deploy.yml` üzerinden otomatik olarak derlenir ve GitHub Pages'e yayınlanır.
