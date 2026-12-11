import type { InquiryProduct } from '@/lib/additional-products';
import type { StandardPartItem } from '@/components/e001-standard-parts';

export const e003PageInfo = {
  code: 'E003',
  revision: 'MEKANİKYA E003',
  slug: '/urunler/hat-ustu-gecis-merdiveni',
  overline: 'MEKANİKYA ENDÜSTRİYEL / E003',
  title: 'Hat üstü geçiş merdiveni (Konveyör köprü platformu)',
  metaTitle: 'Hat üstü geçiş merdiveni | Mekanikya',
  metaDescription:
    'Fabrika ve üretim hatlarında konveyör, boru hattı ve makinelerin üzerinden güvenli geçiş sağlayan çelik köprü merdiveni. Özel ölçü ve parça bazlı teklif talebi.',
  description:
    'Konveyör hatları, boru tesisatları ve üretim ekipmanlarının üzerinden güvenli personel geçişi sağlamak için serbest duran çelik köprü merdiveni. Sipariş aşamasında hat genişliği ve yükseklik boşluğuna göre mühendislik doğrulaması yapılarak özel olarak üretilir.',
  heroImage: '/images/e003/e003-hero.jpg',
  heroImageAlt: 'Mekanikya E003 Hat üstü geçiş merdiveni ürün görseli',
  technicalTitle: 'TEKNİK GÖRÜNÜŞ (MEKANİKYA E003)',
  technicalImage: '/images/e003/e003-teknik.png',
  technicalImageAlt:
    'Mekanikya E003 hat üstü geçiş merdiveni 01-03 numaralı izometrik teknik görünüşü',
  calloutNote: '',
  details: [
    'Örnek geçiş boşluğu: 815 mm (genişlik) × 965 mm (yükseklik)',
    'Platform ölçüsü: 1.220 × 610 mm · Platform kotu: 1.016 mm',
    'Örnek dış ölçü: 2.540 × 762 × 1.778 mm · Çift taraflı korkuluk',
    'Siparişe ve hat ölçülerine özel imalat · tırtıklı kaymaz basamak yüzeyi',
  ],
  specs: [
    ['Ürün Kodu', 'MEKANİKYA E003'],
    ['Malzeme / Yüzey', 'Çelik (endüstriyel toz boya veya galvaniz kaplama seçeneği)'],
    ['Örnek Dış Ölçüler (Y × G × D)', '1.778 × 762 × 2.540 mm'],
    ['Örnek Platform Yüksekliği', '1.016 mm'],
    ['Örnek Platform Ölçüleri (U × G)', '1.220 × 610 mm'],
    ['Örnek Geçiş Boşluğu (Hat Altı Açıklık)', '815 mm (genişlik) × 965 mm (yükseklik)'],
    ['Basamak Ölçüsü / Yüzeyi', '610 × 180 mm · Tırtıklı kaymaz çelik sac'],
    ['Korkuluk Yüksekliği', '762 mm'],
    ['Ayak ve Montaj', 'Serbest duran · 4 adet kaymaz kauçuk merdiven ayağı'],
    ['Üretim ve Onay Durumu', 'Siparişe özel imalat — kesin ölçü, kaynak ve saha güvenliği sipariş aşamasında doğrulanır'],
  ],
  uses: [
    'Konveyör hatları üzeri personel geçişleri',
    'Fabrika içi boru ve kablo tavası geçişleri',
    'Üretim hatları arası güvenli köprü bağlantısı',
    'Özel açıklık ve yükseklikte tesis içi geçişler',
  ],
  note: 'Gösterilen E003 ölçüleri örnek konfigürasyondur. Altından geçilecek konveyör veya boru hattına göre kesin boru kesiti, sac kalınlığı, geçiş açıklığı ve taşıma kapasitesi sipariş aşamasında belirlenir.',
};

export const e003StandardParts: StandardPartItem[] = [
  {
    no: '01',
    ref: 'E003-01',
    category: 'Standart malzeme',
    name: 'Yuvarlak çelik boru (Ana çerçeve ve korkuluk)',
    spec: 'Standart ticari çelik boru',
    unit: 'm / ticari boy',
    sampleQty: 'Metraj siparişte',
    supplierCandidate: 'Deniz Metal (Merzifon) / yerel stokçu',
    image: '/images/e003/e003-01-boru.png',
    imageAlt: 'Yuvarlak çelik boru ürün görseli',
  },
  {
    no: '02',
    ref: 'E003-02',
    category: 'Standart malzeme',
    name: 'Çelik sac (Tırtıklı basamak ve köprü platformu)',
    spec: 'Standart ticari çelik sac',
    unit: 'm² / plaka',
    sampleQty: 'Metraj siparişte',
    supplierCandidate: 'Deniz Metal / Güveniș Metal (Merzifon)',
    image: '/images/e003/e003-02-sac.jpg',
    imageAlt: 'Çelik sac ürün görseli',
  },
  {
    no: '03',
    ref: 'E003-03',
    category: 'Hazır katalog parçası',
    name: 'Kaymaz kauçuk merdiven ayağı (Takviyeli pabuç)',
    spec: 'Boru ucu takviyeli kauçuk pabuç',
    unit: 'adet',
    sampleQty: '4 adet',
    supplierCandidate: 'Standart kauçuk pabuç tedarikçileri',
    image: '/images/e003/e003-03-kaymaz-ayak.jpg',
    imageAlt: 'Kaymaz kauçuk merdiven ayağı ürün görseli',
  },
];

export const e003InquiryProduct: InquiryProduct = {
  id: 'hat-ustu-gecis-merdiveni',
  href: '/urunler/hat-ustu-gecis-merdiveni',
  title: 'Hat üstü geçiş merdiveni (E003)',
  category: 'Mekanikya Endüstriyel',
  description: e003PageInfo.description,
  details: e003PageInfo.details,
  uses: e003PageInfo.uses,
  checks: [
    {
      title: 'Altından geçilecek hat ölçüleri',
      text: 'Konveyör veya boru hattının toplam genişliğini ve yerden yüksekliğini (geçiş boşluğu ihtiyacını) paylaşın.',
    },
    {
      title: 'Basamak genişliği ve saha koşulları',
      text: 'Geçiş genişliğini, zemin durumunu ve iç/dış ortam kaplama tercihini belirtin.',
    },
  ],
  note: e003PageInfo.note,
  source: 'Mekanikya E003',
  fields: [
    {
      id: 'gecisYuksekligi',
      label: 'Gereken geçiş boşluğu yüksekliği',
      kind: 'number',
      unit: 'mm',
      hint: 'Örneğin 965',
    },
    {
      id: 'gecisGenisligi',
      label: 'Gereken geçiş boşluğu açıklığı',
      kind: 'number',
      unit: 'mm',
      hint: 'Örneğin 815',
    },
    {
      id: 'basamakGenisligi',
      label: 'Basamak / yürüme genişliği',
      kind: 'number',
      unit: 'mm',
      hint: 'Örneğin 610 veya 800',
    },
    {
      id: 'parcaKodlari',
      label: 'Talep türü veya parça kodları',
      kind: 'text',
      hint: 'Örneğin komple köprü merdiven veya E003-01, E003-03',
    },
  ],
};
