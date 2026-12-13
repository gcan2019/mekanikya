interface LivestockProduct {
  id: string;
  code: string;
  revision: string;
  title: string;
  description: string;
  specs: readonly (readonly [string, string])[];
  specNotice: string;
  uses: readonly string[];
  options: readonly string[];
  safetyNotice: string;
  catalog?: string;
  whatsappMessage: string;
}

// Yeni HE ürünlerini kendi katalog ve doğrulama notlarıyla bu diziye ekleyin.
export const livestockProducts: readonly LivestockProduct[] = [
  {
    id: 'he-01-tr',
    code: 'HE-01-TR',
    revision: 'REV.00',
    title: 'Ahır ve Hayvan Geçiş Kapısı',
    description: 'Ahır, padok ve hayvan geçiş alanları için tek kanatlı, manuel açılır kaynaklı çelik kapı referansıdır. Kaynaklı kutu profil çerçevesi, iki yatay boru, çapraz takviye ve ayarlanabilir menteşelerden oluşur. Açıklık ve bağlantılar işletmenin yerleşimine ve hayvan türüne göre projelendirilir.',
    specs: [
      ['Direkler dışından genişlik', '2700 mm'],
      ['Direkler arası net açıklık', '2500 mm'],
      ['Kanat genişliği / yüksekliği', '2418 / 1420 mm'],
      ['Zeminden üst kenar', '1500 mm'],
      ['Zeminden alt boşluk', '80 mm'],
      ['Dış çerçeve', '40×40×3 mm'],
      ['Ara yatay borular (2 adet)', 'Ø48,3×2,5 mm'],
      ['Çapraz takviye', 'Ø42,4×2,5 mm'],
      ['Direkler*', '100×100×4 mm'],
      ['Taban plakası*', '200×200×10 mm'],
      ['Ayarlanabilir menteşe', 'M20 · 2 takım'],
      ['Nominal liste ağırlığı*', '87,6 kg'],
    ],
    specNotice: '* Kesim listesine göre; STEP direkleri doludur. 87,6 kg nominal kesim listesi ağırlığıdır, donanım ağırlıkları dahil değildir. Kilit ve ankrajlar doğrulanmamıştır.',
    uses: ['Ahırlar, besi tesisleri ve büyükbaş çiftlikleri', 'Padoklar, hayvan bölmeleri ve gezinti alanları', 'Hayvan sevk koridorları ve yemleme alanları'],
    options: ['Referans: beton üzerine taban plakalı bağlantı; alternatif olarak gömülü direk veya mevcut taşıyıcıya bağlantı değerlendirilir.', 'Müşteriye özel açıklık, yükseklik, açılma yönü ve padok bağlantısı.', 'Hayvan türü ve saha koşullarına göre kilit, menteşe ve yüzey koruması seçimi; galvaniz veya boyalı yüzey seçeneklerinin değerlendirilmesi.'],
    safetyNotice: 'Teknik referans taslağıdır; imalat ve hayvan kullanımı onayı değildir. Kilit mekanizması mevcut modelde geçici/eksiktir. Hayvan türüne göre açıklıklar, baş-boyun-ayak sıkışması, keskin kenarlar, hayvan darbeleri, menteşe, kaynak ve ankraj güvenliği imalat öncesi doğrulanacaktır. Yüzey işlemi ve renk kesinleşmemiştir. Fotoğraflar örnek uygulamalardır; HE-01-TR modelinin üretilmiş hali veya Mekanikya imalatı değildir.',
    catalog: '/images/hayvancilik/he-01-tr/MEKANIKYA_HE01_TR_Urun_Katalogu.pdf',
    whatsappMessage: 'Merhaba, HE-01-TR ahır ve hayvan geçiş kapısı için teklif almak istiyorum. Hayvan türü: … / Net geçiş ölçüsü: … / Montaj konumu: …',
  },
  {
    id: 'he-02-tr',
    code: 'HE-02-TR',
    revision: 'REV.00',
    title: 'Modüler Hayvan Padok ve Bölme Sistemi',
    description: 'Ahır, besi tesisi ve padok alanlarının düzenlenmesine yönelik iki taşıyıcı direk ve dört yatay metal elemandan oluşan sabit çelik bölme paneli referansıdır. Panel düzeni işletmenin yerleşimine göre projelendirilir.',
    specs: [
      ['Direkler arası net açıklık', '2500 mm'],
      ['Direkler dışından genişlik', '2700 mm'],
      ['Taban plakaları dahil genişlik', '2800 mm'],
      ['Zeminden üst profil', '1500 mm'],
      ['Kapak dahil toplam yükseklik', '1501 mm'],
      ['Zeminden alt boşluk', '80 mm'],
      ['Yataylar arası düşey boşluk', '421,7–434,2 mm'],
      ['Direk aks aralığı', '2600 mm'],
      ['Yatay eleman adedi', '4'],
      ['Parça adedi', '10'],
      ['Nominal malzeme ağırlığı', '108,5 kg'],
    ],
    specNotice: 'Ölçüler mevcut CAD referans modeline aittir. Ara elemanlar dolu kesitlidir; ağırlık mevcut kesitlere aittir. Kaplama ve renk kesinleşmemiştir.',
    uses: ['Büyükbaş ahırları ve besi tesisleri', 'Padoklar ve hayvan gezinti alanları', 'Ahır içi bölmeler, geçiş ve bakım koridorları'],
    options: ['Beton zemine taban plakalı bağlantı (referans model), mevcut çelik direğe veya uygun taşıyıcı duvara bağlantı, uygun zeminde gömülü direk.', 'Panel uzunluğu, yüksekliği, alt boşluk ve yatay eleman açıklıkları hayvan türüne göre değerlendirilir.', 'Düz veya köşeli yerleşim, HE-01-TR kapısıyla birlikte projelendirme; sıcak daldırma galvaniz veya boya seçenekleri.'],
    safetyNotice: 'Teknik referans taslağıdır; imalat ve hayvan kullanımı onayı değildir. Mevcut CAD modeli hedef yuvarlak borulu ve orta dikey takviyeli tasarımdan farklıdır. Hayvan sıkışma riskleri, darbe, kaynak, ankraj ve modüler bağlantılar imalat öncesinde doğrulanmalıdır.',
    catalog: '/images/hayvancilik/he-02-tr/MEKANIKYA_HE02_TR_Urun_Katalogu_Kesim_Listesiz.pdf',
    whatsappMessage: 'Merhaba, HE-02-TR modüler hayvan padok ve bölme sistemi için teklif almak istiyorum. Hayvan türü: … / Panel ölçüsü ve adedi: … / Montaj konumu: …',
  },
];
