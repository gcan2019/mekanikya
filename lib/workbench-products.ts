import type { InquiryProduct } from './additional-products';

// END kodları ve öncelikler iç ürün envanteri ile eşleşir.
// Geçici yayın anahtarı: true yapıldığında ürün grubu yeniden görünür.
export const workbenchGroupActive = false;
export const workbenchReferences = [
  [
    "001",
    "Endüstriyel çalışma tezgâhı",
    "P1",
    "RSI LLC · RSI-WSF-1200x800",
    "https://www.rsi-llc.ru/catalog/753/4933/",
    "Profil şaseli, 1200 × 800 mm referans çalışma tezgâhı.",
    "PDF referans görünümü",
    "Atölye çalışma alanı"
  ],
  [
    "002",
    "Tekerlekli çalışma tezgâhı",
    "P2",
    "McMaster-Carr · 4624T23",
    "https://www.mcmaster.com/4624T23/",
    "Tekerlekli, dolaplı çalışma tezgâhı; hareketli çalışma istasyonu düzeni.",
    "STEP modelinden görünüm",
    "Mobil çalışma istasyonları"
  ],
  [
    "003",
    "Delikli kaynak masası",
    "P2",
    "Strong Hand Tools · BuildPro TD5-4830Q-F3",
    "https://www.stronghandtools.com/",
    "Delikli tabla, alt raf ve yan ekipman alanları içeren kaynak fikstür masası referansı.",
    "PDF referans görünümü",
    "Kaynak ve fikstürleme"
  ],
  [
    "004",
    "Takım panolu çalışma tezgâhı",
    "P1",
    "RSI LLC · RSI-WSF-E-1200x800",
    "https://www.rsi-llc.ru/catalog/753/4937/",
    "1200 × 800 mm referans şase ve üst ekipman taşıyıcı çerçevesi; takım panosu ve tabla seçimi talebe göre değerlendirilecektir.",
    "PDF teknik referans görünümü (taşıyıcı çerçeve)",
    "Takım düzenleme ve montaj"
  ],
  [
    "006",
    "Montaj tezgâhı",
    "P1",
    "RSI LLC · WT-STANDART-800x1440x850",
    "https://www.rsi-llc.ru/catalog/211/1851/",
    "800 × 1440 × 850 mm nominal ölçülerde, profil şaseli kaynak ve montaj masası referansı.",
    "STEP modelinden görünüm",
    "Montaj ve parça hazırlama"
  ],
  [
    "007",
    "Paketleme tezgâhı",
    "P1",
    "RSI LLC · RSI-1005",
    "https://www.rsi-llc.ru/catalog/212/1369/",
    "1800 × 1200 × 850 mm nominal ölçülerde güçlendirilmiş referans şase; paketleme yüzeyi ve aksesuarlar ihtiyaca göre değerlendirilecektir.",
    "PDF referans görünümü (taşıyıcı şase)",
    "Paketleme ve ürün hazırlama"
  ],
  [
    "008",
    "Yüksekliği ayarlanabilir tezgâh",
    "P2",
    "Strong Hand Tools · Rhino Scissor Lift TDSL4830",
    "https://www.stronghandtools.com/products/rhino-lift",
    "Hidrolik makaslı, yüksekliği ayarlanabilir çalışma ve kaynak masası referansı.",
    "PDF referans görünümü",
    "Ayarlanabilir çalışma istasyonları"
  ],
  [
    "041",
    "Paslanmaz çalışma tezgâhı",
    "P1",
    "McMaster-Carr · 4380T15",
    "https://www.mcmaster.com/4380T15/",
    "Alt raflı paslanmaz çalışma tezgâhı referansı; paslanmaz malzeme sınıfı kullanım koşullarına göre belirlenir.",
    "STEP modelinden görünüm",
    "Paslanmaz çalışma yüzeyi gereken alanlar"
  ],
  [
    "061",
    "Ağır hizmet tipi çalışma tezgâhı",
    "P1",
    "McMaster-Carr · 9054T12",
    "https://www.mcmaster.com/9054T12/",
    "Çelik üst tabla ve takviyeli taşıyıcı şase içeren ağır hizmet tipi çalışma tezgâhı referansı.",
    "PDF referans görünümü",
    "Atölye bakım ve montaj"
  ]
] as const;

export const workbenchProducts: (InquiryProduct & { image: { src: string; alt: string; verified: boolean } })[] = workbenchReferences.map(([number, title, _priority, model, source, description, visual, use]) => ({
  id: 'end-' + number,
  href: '/end-' + number,
  title,
  category: 'END-' + number + ' · Referans tasarım',
  description,
  details: ['Ürün kodu: END-' + number, 'Referans model: ' + model, 'Ölçü ve donanım seçenekleri teknik değerlendirme sonrası belirlenir.'],
  uses: [use, 'İşletmeye özel çalışma istasyonu planlama'],
  checks: [{ title: 'Çalışma alanı ve yük', text: 'Kullanım alanını, istenen tabla ölçülerini, yükü ve gerekli aksesuarları paylaşın.' }],
  fields: [
    { id: 'dimensions', label: 'İstenen ölçüler', kind: 'text', hint: 'En × boy × yükseklik (mm)' },
    { id: 'load', label: 'Beklenen çalışma yükü', kind: 'number', unit: 'kg', hint: 'Yaklaşık yük' },
    { id: 'requirements', label: 'Kullanım ve donanım', kind: 'text', hint: 'Tabla, raf, tekerlek, takım panosu veya diğer ihtiyaçlar' },
  ],
  note: 'Görsel üçüncü taraf referans modele aittir (' + model + '); Mekanikya tarafından tamamlanmış üretim değildir. Üretim uygunluğu, tasarım hakları, yük kapasitesi, malzeme ve fiyat teknik değerlendirme sonrasında netleştirilir.',
  source,
  status: workbenchGroupActive ? 'active' : 'inactive',
  image: { src: '/images/endustriyel-calisma-tezgahlari/end-' + number + '.webp', alt: visual + ' — ' + model, verified: false },
}));
