import type { InquiryProduct } from '@/lib/additional-products';
import type { StandardPartItem } from '@/components/e001-standard-parts';

export const e002PageInfo = {
  code: 'E002',
  revision: 'MEKANİKYA E002',
  slug: '/urunler/tekerlekli-bakim-merdiveni',
  overline: 'MEKANİKYA ENDÜSTRİYEL / E002',
  title: 'Tekerlekli bakım merdiveni (Yaylı hareketli platform)',
  metaTitle: 'Tekerlekli bakım merdiveni | Mekanikya',
  metaDescription:
    'Fabrika, depo ve bakım atölyeleri için yaylı döner tekerlekli ve kaymaz ayaklı çelik bakım merdiveni. Komple ürün veya standart parça bazında teklif talebi.',
  description:
    'Fabrika ve depo koridorlarında kolayca taşınabilen, üzerine çıkıldığında yaylı tekerleklerin geri çekilmesiyle sabit kauçuk ayakları üzerine oturan çelik bakım merdiveni. Sipariş aşamasında müşteri ölçülerine ve saha şartlarına göre mühendislik doğrulaması yapılarak özel olarak üretilir.',
  heroImage: '/images/e002/e002-hero.jpg',
  heroImageAlt: 'Mekanikya E002 Tekerlekli bakım merdiveni ürün görseli',
  technicalTitle: 'TEKNİK GÖRÜNÜŞ (MEKANİKYA E002)',
  technicalImage: '/images/e002/e002-teknik.png',
  technicalImageAlt:
    'Mekanikya E002 tekerlekli bakım merdiveni 01-04 numaralı izometrik teknik görünüşü',
  calloutNote: '',
  details: [
    'Örnek platform yüksekliği: 1.270 mm · Platform: 610 × 255 mm',
    'Basamak sayısı: 5 (platform dahil) · Örnek dış ölçü: 1.016 × 737 × 2.032 mm',
    'Hareket sistemi: 4 adet yaylı döner tekerlek + kaymaz çalışma ayakları',
    'Siparişe ve müşteri ölçülerine özel imalat · tekerlek/ayak yedek parça teklifi',
  ],
  specs: [
    ['Ürün Kodu', 'MEKANİKYA E002'],
    ['Malzeme', 'Çelik (endüstriyel boya seçeneği)'],
    ['Örnek Platform Yüksekliği', '1.270 mm (müşteri ölçüsüne göre uyarlanır)'],
    ['Örnek Platform Ölçüleri (G × D)', '610 × 255 mm'],
    ['Basamak Sayısı', '5 (platform dahil)'],
    ['Örnek Dış Ölçüler (Y × G × D)', '2.032 × 737 × 1.016 mm'],
    ['Tekerlek ve Sabitleme', '4 adet yaylı döner tekerlek + 4 adet kaymaz kauçuk ayak'],
    ['Üretim ve Onay Durumu', 'Siparişe özel imalat — devrilme, tekerlek ve EN 131-7 uyumu sipariş aşamasında doğrulanır'],
  ],
  uses: [
    'Fabrika içi makine bakım ve ayar işleri',
    'Depo ve raf erişim operasyonları',
    'Belediye ve tesis bakım servisleri',
    'Atölye yüksek ekipman kontrol noktaları',
  ],
  note: 'Gösterilen E002 ölçüleri örnek konfigürasyondur. Kesin boru çapı, sac kalınlığı, tekerlek seçimi ve güvenlik doğrulamaları sipariş aşamasında müşteri sahasına göre belirlenir.',
};

export const e002StandardParts: StandardPartItem[] = [
  {
    no: '01',
    ref: 'E002-01',
    category: 'Standart malzeme',
    name: 'Yuvarlak çelik boru (Ana çerçeve ve korkuluk)',
    spec: 'Standart ticari çelik boru',
    unit: 'm / ticari boy',
    sampleQty: 'Metraj siparişte',
    supplierCandidate: 'Deniz Metal (Merzifon) / yerel stokçu',
    image: '/images/e002/e002-01-boru.png',
    imageAlt: 'Yuvarlak çelik boru ürün görseli',
  },
  {
    no: '02',
    ref: 'E002-02',
    category: 'Standart malzeme',
    name: 'Çelik sac (Delikli kaymaz basamak ve platform)',
    spec: 'Standart ticari çelik sac',
    unit: 'm² / plaka',
    sampleQty: 'Metraj siparişte',
    supplierCandidate: 'Deniz Metal / Güveniș Metal (Merzifon)',
    image: '/images/e002/e002-02-sac.jpg',
    imageAlt: 'Çelik sac ürün görseli',
  },
  {
    no: '03',
    ref: 'E002-03',
    category: 'Hazır katalog parçası',
    name: 'Yaylı döner tekerlek (3 inç merdiven tekerleği)',
    spec: 'Yaylı geri çekilebilir döner tekerlek',
    unit: 'adet',
    sampleQty: '4 adet',
    supplierCandidate: 'Endüstriyel tekerlek tedarikçileri',
    image: '/images/e002/e002-03-yayli-tekerlek.jpg',
    imageAlt: 'Yaylı döner merdiven tekerleği ürün görseli',
  },
  {
    no: '04',
    ref: 'E002-04',
    category: 'Hazır katalog parçası',
    name: 'Kaymaz merdiven ayağı (Kauçuk pabuç)',
    spec: 'Boru ucu kaymaz kauçuk pabuç',
    unit: 'adet',
    sampleQty: '4 adet',
    supplierCandidate: 'Standart kauçuk pabuç tedarikçileri',
    image: '/images/e002/e002-04-kaymaz-ayak.jpg',
    imageAlt: 'Kaymaz merdiven ayağı ürün görseli',
  },
];

export const e002InquiryProduct: InquiryProduct = {
  id: 'tekerlekli-bakim-merdiveni',
  href: '/urunler/tekerlekli-bakim-merdiveni',
  title: 'Tekerlekli bakım merdiveni (E002)',
  category: 'Mekanikya Endüstriyel',
  description: e002PageInfo.description,
  details: e002PageInfo.details,
  uses: e002PageInfo.uses,
  checks: [
    {
      title: 'Platform yüksekliği ve basamak sayısı',
      text: 'Çalışılacak yüksekliği, koridor genişliğini ve zemin durumunu paylaşın.',
    },
    {
      title: 'Tekerlek ve sabitleme tercihi',
      text: 'Yaylı geri çekilen tekerlek veya frenli sanayi tekerleği tercihinizi belirtin.',
    },
  ],
  note: e002PageInfo.note,
  source: 'Mekanikya E002',
  fields: [
    {
      id: 'erisimYuksekligi',
      label: 'Platform yüksekliği (kot)',
      kind: 'number',
      unit: 'mm',
      hint: 'Örneğin 1270',
    },
    {
      id: 'basamakGenisligi',
      label: 'Basamak genişliği',
      kind: 'number',
      unit: 'mm',
      hint: 'Örneğin 610',
    },
    {
      id: 'tekerlekTipi',
      label: 'Tekerlek / sabitleme tercihi',
      kind: 'text',
      hint: 'Örneğin yaylı döner tekerlek veya frenli tekerlek',
    },
    {
      id: 'parcaKodlari',
      label: 'Talep türü veya parça kodları',
      kind: 'text',
      hint: 'Örneğin komple merdiven veya E002-03, E002-04',
    },
  ],
};
