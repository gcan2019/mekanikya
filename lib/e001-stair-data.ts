import type { InquiryProduct } from '@/lib/additional-products';
import type { StandardPartItem } from '@/components/e001-standard-parts';

export const e001PageInfo = {
  code: 'E001',
  revision: 'MEKANİKYA E001',
  slug: '/urunler/endustriyel-celik-merdiven',
  overline: 'MEKANİKYA ENDÜSTRİYEL / E001',
  title: 'Endüstriyel çelik merdiven ve sabit bakım platformu',
  metaTitle: 'Endüstriyel çelik merdiven ve bakım platformu | Mekanikya',
  metaDescription:
    'Merzifon ve Amasya için projeye özel endüstriyel çelik merdiven ve sabit bakım platformu imalatı. Komple ürün veya standart parça bazında teklif talebi.',
  description:
    'Fabrika hatları, konveyör yanları ve makine bakım noktaları için borulu çelik şasi, kaymaz çelik sac basamaklar ve sökülebilir bağlantılarla projelendirilen sabit erişim platformu. Sipariş aşamasında müşteri saha ölçülerine göre mühendislik doğrulaması yapılarak özel olarak üretilir.',
  heroImage: '/images/e001/e001-hero.jpg',
  heroImageAlt: 'Mekanikya E001 Endüstriyel çelik merdiven ve sabit bakım platformu ürün görseli',
  technicalTitle: 'TEKNİK GÖRÜNÜŞ (MEKANİKYA E001)',
  technicalImage: '/images/e001/e001-teknik.png',
  technicalImageAlt:
    'Mekanikya E001 endüstriyel çelik merdiven ve sabit bakım platformu 01-03 numaralı izometrik teknik görünüşü',
  calloutNote: '',
  details: [
    'Örnek platform yüksekliği: 1.070–1.145 mm (sahaya göre uyarlanır)',
    'Platform genişliği: 915 mm · Örnek dış ölçü: 1.700 × 970 × 2.135 mm',
    'Basamak sayısı: 4 (platform dahil) · Kaymaz çelik sac yüzey',
    'Siparişe ve müşteri ölçülerine özel imalat · demonte sevkiyat seçeneği',
  ],
  specs: [
    ['Ürün Kodu', 'MEKANİKYA E001'],
    ['Malzeme', 'Çelik (endüstriyel boya veya galvaniz kaplama seçeneği)'],
    ['Örnek Platform Yüksekliği', '1.070–1.145 mm (müşteri ölçüsüne göre uyarlanır)'],
    ['Örnek Platform Genişliği', '915 mm'],
    ['Basamak Sayısı / Derinliği', '4 (platform dahil) · 240 mm'],
    ['Örnek Dış Ölçüler (Y × G × D)', '2.135 × 970 × 1.700 mm'],
    ['Montaj / Hareket', 'Demonte · Sabit platform'],
    ['Üretim ve Onay Durumu', 'Siparişe özel imalat — kesin ölçü, kaynak ve güvenlik hesabı sipariş aşamasında yapılır'],
  ],
  uses: [
    'Konveyör ve montaj istasyonu yanı erişimler',
    'Makine bakım ve kontrol platformları',
    'Atölye ve depo sabit çalışma basamakları',
    'Özel ölçü projeye göre endüstriyel merdivenler',
  ],
  note: 'Gösterilen E001 ölçüleri örnek konfigürasyondur. Kesin boru çapı, sac kalınlığı, bağlantı elemanı sınıfı, zemin ankrajı ve taşıma kapasitesi sipariş aşamasında müşteri sahasına göre mühendislik doğrulamasıyla belirlenir.',
};

export const e001StandardParts: StandardPartItem[] = [
  {
    no: '01',
    ref: 'E001-01',
    category: 'Standart malzeme',
    name: 'Yuvarlak çelik boru (Ana şasi ve korkuluk)',
    spec: 'Standart ticari çelik boru',
    unit: 'm / ticari boy',
    sampleQty: 'Metraj siparişte',
    supplierCandidate: 'Deniz Metal (Merzifon) / yerel stokçu',
    image: '/images/e001/e001-01-boru.png',
    imageAlt: 'Yuvarlak çelik boru ürün görseli',
  },
  {
    no: '02',
    ref: 'E001-02',
    category: 'Standart malzeme',
    name: 'Çelik sac (Kaymaz basamak ve platform)',
    spec: 'Standart ticari çelik sac',
    unit: 'm² / plaka',
    sampleQty: 'Metraj siparişte',
    supplierCandidate: 'Deniz Metal / Güveniș Metal (Merzifon)',
    image: '/images/e001/e001-02-sac.jpg',
    imageAlt: 'Çelik sac ürün görseli',
  },
  {
    no: '03',
    ref: 'E001-03',
    category: 'Standart bağlantı elemanı',
    name: 'Standart bağlantı elemanları (U-cıvata ve somun)',
    spec: 'Metrik U-cıvata ve somun grubu',
    unit: 'adet / takım',
    sampleQty: 'Adet siparişte',
    supplierCandidate: 'Kurtoğlu Cıvata / Norm',
    image: '/images/e001/e001-03-u-civata.png',
    imageAlt: 'U-cıvata ve somun standart bağlantı elemanı ürün görseli',
  },
];

export const e001InquiryProduct: InquiryProduct = {
  id: 'endustriyel-celik-merdiven',
  href: '/urunler/endustriyel-celik-merdiven',
  title: 'Endüstriyel çelik merdiven ve sabit bakım platformu (E001)',
  category: 'Mekanikya Endüstriyel',
  description: e001PageInfo.description,
  details: e001PageInfo.details,
  uses: e001PageInfo.uses,
  checks: [
    {
      title: 'Platform yüksekliği ve saha yerleşimi',
      text: 'Çıkılacak kot yüksekliğini, zemin koşullarını ve platformun kurulacağı makine/hat kenarı mesafelerini paylaşın.',
    },
    {
      title: 'Genişlik ve taşıma yükü',
      text: 'Kullanım yoğunluğuna göre platform genişliğini ve beklenen çalışma yükünü belirtin.',
    },
  ],
  note: e001PageInfo.note,
  source: 'Mekanikya E001',
  fields: [
    {
      id: 'erisimYuksekligi',
      label: 'Platform yüksekliği (kot)',
      kind: 'number',
      unit: 'mm',
      hint: 'Örneğin 1140',
    },
    {
      id: 'basamakGenisligi',
      label: 'Platform / basamak genişliği',
      kind: 'number',
      unit: 'mm',
      hint: 'Örneğin 915',
    },
    {
      id: 'yuzeyIslemi',
      label: 'Yüzey işlemi ve saha durumu',
      kind: 'text',
      hint: 'Örneğin boyalı / galvaniz, iç mekan veya dış saha',
    },
    {
      id: 'parcaKodlari',
      label: 'Talep türü veya parça kodları',
      kind: 'text',
      hint: 'Örneğin komple platform veya E001-01, E001-02, E001-03',
    },
  ],
};
