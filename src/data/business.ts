export interface ServiceItem {
  id: string;
  laneCode: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  highlights: string[];
  waPreset: string;
}

export interface VehicleCategory {
  id: string;
  code: string;
  label: string;
  headline: string;
  description: string;
  capabilities: string[];
  equipmentNote: string;
  waPreset: string;
}

export interface CorridorItem {
  code: string;
  from: string;
  to: string;
  routeTag: string;
  description: string;
  waPreset: string;
}

export interface DispatchIssueOption {
  id: string;
  label: string;
  code: string;
  messageFragment: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GalleryFrame {
  id: string;
  src: string;
  srcMobile?: string;
  width: number;
  height: number;
  code: string;
  title: string;
  caption: string;
  alt: string;
  aspect: 'wide' | 'square' | 'portrait';
}

export const BUSINESS = {
  name: 'Öztürk Oto Kurtarıcı',
  liveryPrimary: 'ÖZTÜRK OTO KURTARICI',
  liverySecondary: 'YOL YARDIM 724',
  phoneDisplay: '0538 380 71 95',
  phoneHref: 'tel:+905383807195',
  phoneE164: '+905383807195',
  whatsappNumber: '905383807195',
  whatsappDefaultText:
    'Merhaba, oto çekici / oto kurtarma hizmetiniz hakkında bilgi almak istiyorum.',
  whatsappHref:
    'https://wa.me/905383807195?text=Merhaba%2C%20oto%20%C3%A7ekici%20%2F%20oto%20kurtarma%20hizmetiniz%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.',
  email: 'bursaotokurtarma0990@gmail.com',
  emailHref: 'mailto:bursaotokurtarma0990@gmail.com',
  locationShort: 'Yıldırım, Bursa',
  city: 'Bursa',
  districtBase: 'Yıldırım',
  country: 'TR',
  hoursDisplay: '7/24',
  hoursDetail: '00:00 – 23:59 · Haftanın Her Günü',
  insuranceNote:
    'Sigorta anlaşmalı — anlaşmalı sigorta şirketleriyle çalışıyoruz',
  intercitySummary: "Bursa'dan İstanbul, Ankara ve çevre illere",
  ogImagePath: '/images/og-canva-banner.jpg',
  logoPath: '/images/logo.webp',
} as const;

export const VERIFIED_METRICS = [
  { value: '7/24', label: 'Kesintisiz Hat', code: '00:00–23:59' },
  { value: '13 İlçe', label: 'Bursa Kapsama', code: 'YILDIRIM MERKEZ' },
  { value: '6 Hizmet', label: 'Çekici & Kurtarma', code: 'PLATFORM / VİNÇ' },
  { value: 'Şehirlerarası', label: 'Otoban Destek', code: 'İST · ANK · ÇEVRE' },
] as const;

export const DISTRICTS = [
  'Osmangazi',
  'Nilüfer',
  'Yıldırım',
  'Gemlik',
  'Mudanya',
  'İnegöl',
  'Gürsu',
  'Kestel',
  'Karacabey',
  'Orhangazi',
  'Mustafakemalpaşa',
  'Yenişehir',
  'İznik',
] as const;

export type DistrictName = (typeof DISTRICTS)[number];

export const SERVICES: ServiceItem[] = [
  {
    id: 'oto-cekici',
    laneCode: 'HAT 01',
    title: 'Oto Çekici Hizmeti',
    shortLabel: 'Platform / Kayar Kasa',
    subtitle: 'Bursa içi ve çevre yollarda güvenli araç taşıma',
    description:
      'Arızalanan veya hareketsiz kalan aracınızı hidrolik kayar kasa platform ile yerden kontrollü şekilde yükleyip dilediğiniz servise ya da adrese ulaştırıyoruz.',
    highlights: [
      'Kayar kasa platform yükleme',
      'Sabitleme kayışları ile güvenli taşıma',
      'Bursa’nın 13 ilçesinde aktif yönlendirme',
    ],
    waPreset: 'oto çekici (platform / kayar kasa araç taşıma)',
  },
  {
    id: 'yol-yardimi',
    laneCode: 'HAT 02',
    title: 'Yol Yardımı',
    shortLabel: 'Akü · Lastik · Yakıt',
    subtitle: 'Yerinde çözüm odaklı hızlı yol destek ekibi',
    description:
      'Çekici gerektirmeyen durumlarda bulunduğunuz noktaya gelerek akü takviyesi, stepne/lastik değişimi ve yakıt ikmali desteği sağlıyoruz.',
    highlights: [
      'Akü takviyesi',
      'Lastik değişimi',
      'Yakıt ikmali desteği',
    ],
    waPreset: 'yol yardımı (akü takviyesi / lastik değişimi / yakıt ikmali)',
  },
  {
    id: 'kaza-kurtarma',
    laneCode: 'HAT 03',
    title: 'Kaza Sonrası Araç Kurtarma',
    shortLabel: 'Hasarlı Araç Tahliyesi',
    subtitle: 'Kaza mahallinden güvenli ve kontrollü tahliye',
    description:
      'Trafik kazası sonrası hareket edemeyen araçları emniyetli biçimde yoldan alıyor, servis veya otopark noktasına sevk ediyoruz. Anlaşmalı sigorta şirketleriyle çalışıyoruz.',
    highlights: [
      'Hasarlı araç için kontrollü yükleme',
      'Sigorta anlaşmalı süreç desteği',
      'Gece ve gündüz 7/24 ulaşılabilir hat',
    ],
    waPreset: 'kaza sonrası araç kurtarma',
  },
  {
    id: 'otoban-sehirlerarasi',
    laneCode: 'HAT 04',
    title: 'Otoban / Şehirlerarası Çekici',
    shortLabel: 'İstanbul · Ankara · Çevre İller',
    subtitle: 'Uzun mesafe ve otoyol araç transferi',
    description:
      "Bursa'dan İstanbul, Ankara ve çevre illere planlı veya acil şehirlerarası araç taşıma ile otoyol acil çekici hizmeti sunuyoruz.",
    highlights: [
      'Bursa – İstanbul – Ankara hattı',
      'Çevre illere doğrudan araç transferi',
      'Otoyol üzerinde emniyetli müdahale',
    ],
    waPreset: 'otoban / şehirlerarası çekici',
  },
  {
    id: 'ticari-agir-vasita',
    laneCode: 'HAT 05',
    title: 'Hafif Ticari ve Ağır Vasıta Çekici',
    shortLabel: 'Kamyon · Kamyonet · Minibüs',
    subtitle: 'Ticari filolar ve yüksek tonajlı araçlar için taşıma',
    description:
      'Minibüs, panelvan, kamyonet ve kamyon sınıfı araçların yolda kalma veya arıza durumlarında uygun kurtarıcı donanımıyla taşıma sağlıyoruz.',
    highlights: [
      'Minibüs ve panelvan taşıma',
      'Kamyonet ve kamyon çekici desteği',
      'Ticari zaman kaybını azaltan hızlı sevk',
    ],
    waPreset: 'hafif ticari / ağır vasıta çekici',
  },
  {
    id: 'vinc-kurtarma',
    laneCode: 'HAT 06',
    title: 'Vinç ile Araç Kurtarma',
    shortLabel: 'Şarampol · Hendek · Off-Road',
    subtitle: 'Zorlu arazi ve yol dışı kurtarma operasyonları',
    description:
      'Hendeğe, şarampole veya çamura saplanan araçları vinç destekli kurtarma ekipmanlarımızla ek hasar riskini en aza indirerek çıkarıyoruz.',
    highlights: [
      'Hendeğe / şarampole düşen araç kurtarma',
      'Off-road ve kırsal yol müdahalesi',
      'Kontrollü halat ve vinç operasyonu',
    ],
    waPreset: 'vinç ile araç kurtarma',
  },
];

export const DISPATCH_ISSUES: DispatchIssueOption[] = [
  {
    id: 'ariza',
    label: 'Arıza',
    code: '01',
    messageFragment: 'Aracım arızalandı, oto çekici desteğine ihtiyacım var.',
  },
  {
    id: 'kaza',
    label: 'Kaza',
    code: '02',
    messageFragment: 'Kaza sonrası araç kurtarma ve çekici desteğine ihtiyacım var.',
  },
  {
    id: 'lastik',
    label: 'Lastik Patladı',
    code: '03',
    messageFragment: 'Lastiğim patladı, yol yardımı / lastik değişimi desteğine ihtiyacım var.',
  },
  {
    id: 'aku',
    label: 'Akü Bitti',
    code: '04',
    messageFragment: 'Aracımın aküsü bitti, akü takviyesi için yol yardımı istiyorum.',
  },
  {
    id: 'yakit',
    label: 'Yakıt Bitti',
    code: '05',
    messageFragment: 'Yakıtım bitti, yakıt ikmali yol yardımı desteğine ihtiyacım var.',
  },
  {
    id: 'otoban',
    label: 'Otoban / Şehirlerarası',
    code: '06',
    messageFragment: 'Otoban / şehirlerarası çekici hizmeti hakkında bilgi ve destek almak istiyorum.',
  },
  {
    id: 'vinc',
    label: 'Vinç Kurtarma',
    code: '07',
    messageFragment: 'Aracım yoldan çıktı / saplandı, vinç ile araç kurtarma desteğine ihtiyacım var.',
  },
];

export const VEHICLE_CATEGORIES: VehicleCategory[] = [
  {
    id: 'binek',
    code: 'SINIF A',
    label: 'Binek Araç',
    headline: 'Otomobil & SUV İçin Kayar Kasa Platform',
    description:
      'Alçak şasili otomobillerden SUV modellerine kadar tüm binek araçlar, tampon ve alt takım güvenliği gözetilerek kayar kasa platforma alınır.',
    capabilities: [
      'Sedans, hatchback, SUV ve elektrikli/hibrit binek araçlar',
      'Dar şehir içi sokaklarda ve ana arterlerde pratik yükleme',
      'Akü takviyesi, lastik değişimi ve yakıt desteği',
    ],
    equipmentNote: 'Hidrolik kayar kasa platform + çok noktalı tekerlek sabitleme',
    waPreset: 'Binek araç için oto çekici / yol yardımı',
  },
  {
    id: 'hafif-ticari',
    code: 'SINIF B',
    label: 'Hafif Ticari',
    headline: 'Minibüs, Panelvan ve Kamyonet Taşıma',
    description:
      'Şehir içi dağıtımda veya otoyolda arızalanan kamyonet, panelvan ve minibüsler için aks mesafesi ve ağırlığa uygun çekici yönlendiriyoruz.',
    capabilities: [
      'Panelvan, hafif kamyonet ve yolcu minibüsleri',
      'Sanayi bölgeleri, şehir merkezi ve çevre yolları',
      'Servis veya depo noktasına kesintisiz teslimat',
    ],
    equipmentNote: 'Yüksek taşıma kapasiteli platform ve güçlendirilmiş halat çekişi',
    waPreset: 'Hafif ticari araç (kamyonet / minibüs) çekici',
  },
  {
    id: 'agir-vasita',
    code: 'SINIF C',
    label: 'Ağır Vasıta',
    headline: 'Kamyon ve Ağır Ticari Kurtarma Desteği',
    description:
      'Yüksek tonajlı kamyon ve ağır ticari araçların arıza ya da kaza anlarında yol güvenliğini sağlayarak yetkili servise veya güvenli alana naklini gerçekleştiriyoruz.',
    capabilities: [
      'Kamyon ve ağır ticari sınıf araçlar',
      'Bursa çevre yolları, organize sanayi ve şehirlerarası hatlar',
      '7/24 koordineli yönlendirme',
    ],
    equipmentNote: 'Ağır vasıta sınıfına uygun kurtarıcı ve çekici konfigürasyonu',
    waPreset: 'Ağır vasıta / kamyon çekici',
  },
  {
    id: 'vincli-kurtarma',
    code: 'SINIF D',
    label: 'Vinçli Kurtarma',
    headline: 'Hendek, Şarampol ve Off-Road Kurtarma',
    description:
      'Standart çekicinin ulaşamadığı eğimli alanlarda, hendeğe veya şarampole düşen ya da arazi şartlarında saplanan araçlar için vinçli kurtarma uyguluyoruz.',
    capabilities: [
      'Şarampol ve hendek tahliyesi',
      'Çamur, kar ve kırsal yol off-road kurtarma',
      'Kurtarma sonrası doğrudan platform ile servise sevk',
    ],
    equipmentNote: 'Vinç destekli kurtarma ve kontrollü açılı çekim ekipmanı',
    waPreset: 'Vinç ile araç kurtarma (şarampol / hendek / off-road)',
  },
];

export const CORRIDORS: CorridorItem[] = [
  {
    code: 'ROT-34',
    from: 'BURSA',
    to: 'İSTANBUL',
    routeTag: 'OTOYOL / KUZEY HATTI',
    description:
      'Bursa’dan İstanbul’un Avrupa ve Anadolu yakasına otoyol acil çekici veya planlı araç transferi.',
    waPreset: "Bursa'dan İstanbul yönüne şehirlerarası çekici",
  },
  {
    code: 'ROT-06',
    from: 'BURSA',
    to: 'ANKARA',
    routeTag: 'DOĞU KORİDORU',
    description:
      'Bursa – İnegöl çıkışı üzerinden Ankara hattında arıza, kaza sonrası taşıma ve şehirlerarası sevk.',
    waPreset: "Bursa'dan Ankara yönüne şehirlerarası çekici",
  },
  {
    code: 'ROT-16+',
    from: 'BURSA',
    to: 'ÇEVRE İLLER',
    routeTag: 'MARMARA & EGE BAĞLANTISI',
    description:
      'Bursa merkezli olarak çevre illere ve otoyol bağlantı noktalarına 7/24 otoban ve şehirlerarası çekici.',
    waPreset: "Bursa'dan çevre illere şehirlerarası çekici",
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'highway-flatbed',
    src: '/images/hero-bursa-oto-kurtarma.webp',
    srcMobile: '/images/hero-bursa-oto-kurtarma-mobile.webp',
    width: 1600,
    height: 900,
    code: 'SAHA 01 · OTOYOL / ÇEVRE YOLU',
    title: 'Kayar Kasa Platform İle Güvenli Sevk',
    caption:
      'Öztürk Oto Kurtarıcı logolu platform aracı üzerinde sabitlenmiş SUV araç taşıması.',
    alt: 'Öztürk Oto Kurtarıcı beyaz kayar kasa oto çekici üzerinde taşınan gri SUV, Bursa çevre yolu',
    aspect: 'wide',
  },
  {
    id: 'fleet-front',
    src: '/images/hakkimizda-oto-cekici.webp',
    width: 800,
    height: 800,
    code: 'SAHA 02 · HAZIR FİLO',
    title: '7/24 Göreve Hazır Çekici Aracımız',
    caption:
      'Yıldırım merkezli operasyonumuzda aktif görev yapan Öztürk Oto Kurtarıcı aracı.',
    alt: 'Öztürk Oto Kurtarıcı YOL YARDIM 724 yazılı beyaz oto çekici aracının ön çapraz görünümü',
    aspect: 'square',
  },
  {
    id: 'city-ops',
    src: '/images/neden-biz-oto-kurtarma.webp',
    width: 700,
    height: 900,
    code: 'SAHA 03 · BURSA ŞEHİR İÇİ',
    title: 'Şehir İçi Arterlerde Kontrollü Taşıma',
    caption:
      'Bursa şehir içi trafiğinde binek araç yükleme ve emniyetli nakil çalışması.',
    alt: 'Bursa şehir içinde kırmızı binek araç taşıyan Öztürk Oto Kurtarıcı oto çekici aracı',
    aspect: 'portrait',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Bursa’nın hangi ilçelerine oto çekici ve yol yardımı gönderiyorsunuz?',
    answer:
      'Yıldırım merkezli olarak Osmangazi, Nilüfer, Yıldırım, Gemlik, Mudanya, İnegöl, Gürsu, Kestel, Karacabey, Orhangazi, Mustafakemalpaşa, Yenişehir ve İznik olmak üzere Bursa’nın 13 ilçesinde 7/24 hizmet veriyoruz.',
  },
  {
    question: 'Aradığımda veya WhatsApp’tan yazdığımda süreç nasıl ilerliyor?',
    answer:
      '0538 380 71 95 numarasından aradığınızda ya da WhatsApp üzerinden konumunuzu, araç tipinizi ve yaşadığınız durumu paylaştığınızda uygun çekici veya yol yardım aracını yönlendiriyor, rota ve ücret bilgisini yola çıkmadan önce netleştiriyoruz.',
  },
  {
    question: 'Sigorta anlaşmalı oto kurtarma hizmeti veriyor musunuz?',
    answer:
      'Evet. Anlaşmalı sigorta şirketleriyle çalışıyoruz. Kaza veya arıza sonrası poliçeniz kapsamındaki yönlendirme ve evrak süreci için arama sırasında bilgi verebilirsiniz.',
  },
  {
    question: 'Gece saatlerinde, hafta sonu veya resmi tatillerde ulaşabilir miyim?',
    answer:
      'Evet. Öztürk Oto Kurtarıcı 00:00 – 23:59 saatleri arasında, haftanın 7 günü 24 saat kesintisiz hizmet verir.',
  },
  {
    question: 'Oto çekici ve yol yardım ücretleri neye göre belirlenir?',
    answer:
      'Ücretlendirme; bulunduğunuz ilçe veya otoyol noktası, aracın bırakılacağı mesafe, araç sınıfı (binek, hafif ticari, ağır vasıta) ve vinçli kurtarma gibi ek ekipman gereksinimine göre şeffaf biçimde telefon veya WhatsApp üzerinden paylaşılır.',
  },
  {
    question: 'Bursa dışına, örneğin İstanbul veya Ankara’ya araç taşıma yapıyor musunuz?',
    answer:
      "Evet. Bursa'dan İstanbul, Ankara ve çevre illere otoban ve şehirlerarası oto çekici hizmeti sunuyoruz. Hem acil yol arızalarında hem planlı araç transferlerinde bizimle iletişime geçebilirsiniz.",
  },
];

export function buildWhatsappUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
