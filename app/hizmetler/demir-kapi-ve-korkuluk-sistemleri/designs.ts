export interface DoorDesign {
  code: string;
  name: string;
  brand: string;
  assets: string;
  applicationAlt: string;
  cadAlt: string;
  features: string[];
  dimensions: { label: string; value: string }[];
  parts: { number: string; name: string; detail: string; quantity: number }[];
  catalog: string;
  note: string;
}

// Add future gate and railing designs as new entries; each has its own assets and technical data.
export const designs: DoorDesign[] = [
  {
    code: 'DK-01-TR',
    name: 'Modern Sürgülü Bahçe Kapısı',
    brand: 'MEKANİKYA',
    assets: '/images/demir-kapi/dk-01-tr',
    applicationAlt: 'Yatay profilli antrasit sürgülü demir bahçe kapısı, gerçek uygulama referans fotoğrafı',
    cadAlt: 'Mekanikya modern yatay profilli sürgülü demir bahçe kapısı tasarımı.',
    features: [
      'Çelik kutu profil konstrüksiyon',
      'Modern yatay profil tasarımı',
      'Raylı hareket mekanizması',
      'Manuel veya otomatik kullanım seçeneği',
      'Müşteriye özel ölçü ve renk seçenekleri',
      'İmalat ve yerinde montaj',
    ],
    dimensions: [
      { label: 'Net geçiş', value: '3500 mm' },
      { label: 'Kanat boyutu', value: '4000 × 1600 mm' },
      { label: 'Hareket', value: '3770 mm' },
      { label: 'Ray uzunluğu', value: '9000 mm' },
    ],
    parts: [
      { number: '01', name: 'V kanallı taşıyıcı tekerlek', detail: 'Ø98 mm (nominal 100); çift rulman. Kanat yükünü raya aktarır.', quantity: 2 },
      { number: '02', name: 'V tipi zemin rayı', detail: '3000 × 65,7 mm; 3 mm sac. Tekerleği yönlendirir; toplam 9 m.', quantity: 3 },
      { number: '03', name: 'Dört makaralı üst kılavuz', detail: 'Ø45 mm makaralar; 60 mm profil ayarı. Kanadın yanal hareketini sınırlar.', quantity: 1 },
      { number: '04', name: 'Kauçuk tamponlu sonlandırıcı', detail: '120 × 111,3 × 106 mm. Açılma ve kapanma uçlarında hareketi sınırlar.', quantity: 2 },
      { number: '05', name: 'Üst yakalama sistemi', detail: '6 mm sac; 68 mm iç açıklık; 40 × 40 × 3 mm destek. Kapalı kanadı karşılar.', quantity: 1 },
      { number: '06', name: 'Çelik kanat konstrüksiyonu', detail: 'Alt: 80 × 60 × 3; çerçeve: 60 × 60 × 2,5; dolgu: 16 × (60 × 20 × 1,5 mm).', quantity: 1 },
      { number: '07', name: 'Taşıyıcı direk ve taban', detail: '120 × 120 × 4 mm profil; 200 × 200 × 12 mm taban; 4 × Ø14 mm delik.', quantity: 2 },
      { number: '08', name: 'Tekerlek adaptör plakası', detail: '130 × 60 × 6 mm; 2 × Ø9 mm delik, 90 mm aks aralığı. Sökülebilir bağlantı.', quantity: 2 },
    ],
    catalog: 'MEKANIKYA_DK-01-TR_Katalog.pdf',
    note: 'Ölçüler örnek tasarıma aittir. Kilit, motor, ray birleşimleri ve bağlantı elemanları saha projesinde kesinleştirilir. Güvenlik ve dayanım doğrulaması imalat öncesinde yapılır. Renkler teknik parça ayrımı içindir; CAD görselleri imalat fotoğrafı değildir.',
  },
];
