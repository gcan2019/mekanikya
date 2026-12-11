import type { InquiryProduct } from './additional-products';

export type MetalFormingVariant = {
  code: string;
  title: string;
  description: string;
  whatsappTopic: string;
};

export type MetalFormingReference = {
  label: string;
  url: string;
  kind: 'CAD / Teknik Çizim Referansı' | 'Ürün Grubu Referansı';
};

export type MetalFormingSpec = {
  label: string;
  value: string;
};

export type MetalFormingGalleryEntry = {
  src: string;
  alt: string;
  label: string;
  caption: string;
};

export const metalFormingCategory = 'metal-sekillendirme-makineleri';

export const metalFormingExtras: Record<
  string,
  {
    alt: string;
    caption: string;
    schematicSvg: string;
    gallery?: MetalFormingGalleryEntry[];
    specs?: MetalFormingSpec[];
    variants: MetalFormingVariant[];
    references: MetalFormingReference[];
  }
> = {
  'manuel-silindir-sac-kivirma-makinesi': {
    alt: 'Masaüstü manuel silindir sac kıvırma makinesi (3 toplu SJ-300 / S-300 tipi kompakt gövde) — Mekanikya tasarım konsepti',
    caption: 'Mekanikya tasarım konsepti · Stüdyo görünümü',
    schematicSvg: '/images/metal-forming/manuel-silindir-sac-kivirma-makinesi.svg',
    specs: [
      {
        label: 'Çalışma sistemi',
        value: '3 toplu (üç silindirli) masaüstü manuel haddeleme — kapalı yan dişli tahriki ve dikey çevirme kolu',
      },
      {
        label: 'Sac ve kavis ayarı',
        value: 'Ön sac besleme tablası, üstten L-mandallı sıkıştırma vidaları ve arka volanlı kavis yarıçapı ayarı',
      },
      {
        label: 'Silindir ve tel kanalları',
        value: 'Hassas taşlanmış çelik silindirler ve sağ uçta 3 kademeli tel/çubuk halka kıvırma kanalı',
      },
      {
        label: 'Kurulum yapısı',
        value: 'Çalışma tezgâhına cıvatalamaya veya mengeneye sabitlemeye uygun kompakt çelik gövde',
      },
    ],
    variants: [
      {
        code: '01',
        title: 'Kompakt masaüstü 3 toplu gövde (300 mm sınıfı)',
        description:
          'Ön sac besleme tablası, üstten mandallı sıkıştırma vidaları, kapalı sol dişli kutusu ve sağ yanda dikey çevirme kolu bulunan alçak profilli masaüstü düzen.',
        whatsappTopic: 'kompakt masaüstü 3 toplu gövde (300 mm sınıfı)',
      },
      {
        code: '02',
        title: 'Geniş atölye modeli ve açılabilir üst top (500–650 mm sınıfı)',
        description:
          'Tam kapatılmış silindirik sac boruların makineden rahatça çıkarılabilmesi için açılabilir üst mil kilidi ve genişletilmiş çalışma boyu değerlendirmesi.',
        whatsappTopic: 'geniş atölye modeli / açılabilir üst top',
      },
      {
        code: '03',
        title: 'Tel / çubuk kanallı ve yüzeye özel silindir seçeneği',
        description:
          'Silindir sağ ucunda entegre 3 kademeli tel/çubuk halka kıvırma kanalları ile paslanmaz veya alüminyum saclara uygun taşlanmış silindir talebi.',
        whatsappTopic: 'tel kanallı / özel taşlanmış silindir seçeneği',
      },
    ],
    references: [
      {
        label: 'ForgeTechDesigns — Desktop Sheet & Tube Rolling Machine (Ürün 14 · 3B CAD & PDF/DXF referansı)',
        url: 'https://www.etsy.com/listing/4509853191/desktop-sheet-tube-rolling-machine',
        kind: 'CAD / Teknik Çizim Referansı',
      },
      {
        label: 'Say-Mak SR Serisi — Manuel Silindir Makineleri',
        url: 'https://www.say-mak.com.tr/manuel-silindir-makineleri/sr',
        kind: 'Ürün Grubu Referansı',
      },
    ],
  },
  'manuel-boru-ve-profil-bukme-makinesi': {
    alt: 'Manuel boru ve profil bükme makinesi (dikey stant, değiştirilebilir dairesel bükme kalıbı, karşı makara ve uzun çekme kolu) — Mekanikya tasarım konsepti',
    caption: 'Mekanikya tasarım konsepti · Özel teklif',
    schematicSvg: '/images/metal-forming/manuel-boru-ve-profil-bukme-makinesi.svg',
    specs: [
      {
        label: 'Çalışma sistemi',
        value: 'Uzun çekme kollu (pull-around handle), tamamen mekanik bükme — elektrik ve hidrolik piston gerektirmez',
      },
      {
        label: 'Referans boru dış çapları',
        value: '19,05 mm (¾"), 22,2 mm (⅞"), 25,4 mm (1"), 31,8 mm (1¼") hassas/mekanik borular, ek kalıpla daha küçük çaplar (Rorty #1) ve 48 mm\'ye kadar boru çapı (TR1 CAD beyanı)',
      },
      {
        label: 'Referans bükme açısı',
        value: '0° – 120° (TR1 CAD referansı) ve 0° – 180° tam dönüşlü büküm (Rorty Tube Bender #1 referansı)',
      },
      {
        label: 'Kalıp yapısı',
        value: 'Farklı boru dış çaplarına göre tornada işlenen, değiştirilebilir bükme kalıbı ve karşı makara setleri',
      },
      {
        label: 'Gövde ve saklama',
        value: 'Çelik profilden dikey stant ve bükme kafası; kullanılmadığında hızlıca sökülüp (demonte edilip) saklanabilir',
      },
      {
        label: 'Ölçüm ve malzeme hesabı',
        value: 'Büküm planına göre malzeme/boy gereksinimi hesabı ve açı kontrolüyle tekrarlanabilir büküm',
      },
    ],
    variants: [
      {
        code: '01',
        title: 'Dikey stantlı ve uzun çekme kollu mekanik gövde (0–180°)',
        description:
          'Hidrolik piston veya elektrik gerektirmeden yalnızca kol kuvvetiyle çalışan, iş bitiminde kolayca sökülüp kaldırılabilen dikey stantlı ve uzun çekme kollu ana bükme gövdesi (Rorty Tube Bender #1 konsepti).',
        whatsappTopic: 'dikey stantlı ve uzun çekme kollu mekanik gövde (0-180°)',
      },
      {
        code: '02',
        title: 'Hassas ve mekanik borular için kalıp seti (Ø19,05 – Ø31,8 mm ve altı)',
        description:
          'Motosiklet, buggy ve go-kart şasilerinde sık kullanılan 19,05 mm (¾"), 22,2 mm (⅞"), 25,4 mm (1"), 31,8 mm (1¼") ve daha küçük çaplı borular için tornada işlenmiş değiştirilebilir kalıp setleri.',
        whatsappTopic: 'Ø19,05 - Ø31,8 mm hassas boru kalıp seti',
      },
      {
        code: '03',
        title: 'Geniş çaplı borular için ağır hizmet kalıp değerlendirmesi (Ø48 mm\'ye kadar / 0–120°)',
        description:
          'TR1 CAD referansındaki 0–120° açı aralığı ve Ø48 mm\'ye kadar boru çapı hedefi doğrultusunda, boru et kalınlığı ve bükme kuvvetine göre boyutlandırılan kalıp ve gövde değerlendirmesi.',
        whatsappTopic: 'Ø48 mm sınıfa kadar ağır hizmet boru bükme ve ek kalıp',
      },
    ],
    references: [
      {
        label: 'Free3D — Manual Tube Bender 3B Model Referansı (tube-bender-5453)',
        url: 'https://free3d.com/3d-model/tube-bender-5453.html',
        kind: 'CAD / Teknik Çizim Referansı',
      },
      {
        label: 'Free3D — TR1 Manual Tube Bender 3B CAD Montajı (tube-bender-4949 · SolidWorks / STEP / IGES / Parasolid)',
        url: 'https://free3d.com/3d-model/tube-bender-4949.html',
        kind: 'CAD / Teknik Çizim Referansı',
      },
      {
        label: 'Rorty — Tube Bender #1 (29 sayfa imalat kılavuzu, 13 CAD teknik çizim, 18 3B görsel ve BOM)',
        url: 'https://rorty.net/product/tube-bender-1/',
        kind: 'CAD / Teknik Çizim Referansı',
      },
    ],
  },
  'manuel-profil-ve-boru-kivirma-makinesi': {
    alt: 'Manuel 3 toplu kutu profil ve boru kıvırma makinesi (kademeli çift çelik yan plaka, flanşlı yatak, zincir tahrikli alt rulolar ve üst baskı vidası) — Mekanikya tasarım konsepti',
    caption: 'Mekanikya tasarım konsepti · Stüdyo görünümü',
    schematicSvg: '/images/metal-forming/manuel-boru-ve-profil-bukme-makinesi.svg',
    gallery: [
      {
        src: '/images/metal-forming/manuel-profil-ve-boru-kivirma-makinesi.jpg',
        alt: 'Manuel 3 toplu kutu profil ve boru kıvırma makinesi — Mekanikya stüdyo görünümü',
        label: '01 · Stüdyo Görünümü',
        caption: 'Mekanikya tasarım konsepti · 3 toplu kademeli çift plaka ve zincir tahrikli gövde',
      },
      {
        src: '/images/metal-forming/manuel-profil-ve-boru-kivirma-sema.jpg?v=2',
        alt: 'Manuel 3 toplu profil kıvırma makinesi teknik yapı ve alt rulo eksen açıklığı şeması',
        label: '02 · Teknik Yapı Şeması',
        caption: 'Mekanikya teknik yapı şeması · Kademeli yan plakalar, üst kızak ve arka yatay zincir tahriki',
      },
      {
        src: '/images/metal-forming/manuel-profil-ve-boru-kivirma-uygulama.jpg',
        alt: 'Mekanikya 3 toplu profil kıvırma makinesinde kutu profil yay kıvırma konsept görünümü',
        label: '03 · Profil Kıvırma',
        caption: 'Mekanikya çalışma konsepti · Kutu profilde kademeli yay ve kemer kıvırma prensibi',
      },
    ],
    specs: [
      {
        label: 'Çalışma sistemi',
        value: '3 toplu (üç makaralı) piramit haddeleme — üst trapez baskı vidası ve yan çevirme kolu ile kademeli yay/çember kıvırma',
      },
      {
        label: 'İşlenebilen kesit tipleri',
        value: 'Kare ve dikdörtgen kutu profiller (referans montajda 40×40 ve 50×30 mm\'ye kadar), düz lama, dolu çubuk ve yuvarlak borular',
      },
      {
        label: 'Tahrik ve yataklama',
        value: 'Flanşlı rulman yatakları, Ø30 mm sınıfı çelik miller ve alt iki ruloyu birlikte döndüren zincir-dişli senkron tahriki',
      },
      {
        label: 'Makara / bilezik yapısı',
        value: 'Farklı kutu profil genişliklerine göre ayarlanabilir yan dayama bilezikleri veya boru çapına uygun değiştirilebilir makaralar',
      },
    ],
    variants: [
      {
        code: '01',
        title: 'Kutu profil ve lama için ayarlanabilir bilezikli 3 toplu gövde',
        description:
          'Kademeli delikli çift çelik yan plaka, flanşlı rulman yatakları, arka zincir tahriki ve farklı kutu profil genişliklerine göre mil üzerinde ayarlanabilen yan bilezikli standart düzen.',
        whatsappTopic: 'ayarlanabilir bilezikli 3 toplu kutu profil kıvırma gövdesi',
      },
      {
        code: '02',
        title: 'Yuvarlak borular için oluklu makara seti seçeneği',
        description:
          'Sera kemeri, tente ve korkuluk yaylarında yuvarlak boruların dış çapını ezmeden sarmak için boru çapına özel işlenmiş radüslü 3\'lü makara takımı.',
        whatsappTopic: 'yuvarlak boru için 3 toplu radüslü makara seti',
      },
      {
        code: '03',
        title: 'Özel profil kesiti ve ağır hizmet atölye şasesi',
        description:
          'Daha kalın etli kutu profiller, köşebentler veya tezgâh altı dikme sehpa ihtiyacı için kesit ölçünüze göre güçlendirilmiş mil ve gövde değerlendirmesi.',
        whatsappTopic: 'özel profil kesiti ve sehpalı ağır hizmet 3 toplu model',
      },
    ],
    references: [
      {
        label: 'GrabCAD — Manual Pipe Bender with Interchangeable Rollers for Various Profiles (3B CAD Referansı)',
        url: 'https://grabcad.com/library/manual-pipe-bender-with-interchangeable-rollers-for-various-profiles-1',
        kind: 'CAD / Teknik Çizim Referansı',
      },
      {
        label: 'Cad Crowd — CAD Design of Manual Tube & Profile Roller (SolidWorks 3B Model Referansı)',
        url: 'https://www.cadcrowd.com/3d-models/cad-design-of-manual-tube-bender',
        kind: 'CAD / Teknik Çizim Referansı',
      },
      {
        label: 'ТР1.00000 СБ — 3 Toplu Manuel Profil Kıvırma Montaj Resmi Referansı',
        url: 'https://freelance.ru/portfolio/project/view/193799',
        kind: 'CAD / Teknik Çizim Referansı',
      },
      {
        label: 'VDH — 3 Makaralı Profil Kıvırma Gövde ve Çalışma Düzeni İncelemesi',
        url: 'https://vdh.com.ua/ua/a426539-kak-sdelat-trubogib.html',
        kind: 'CAD / Teknik Çizim Referansı',
      },
      {
        label: 'Töreci Makine — Manuel Boru ve Profil Bükme Makinası',
        url: 'https://www.toreci.com.tr/manuel-boru-ve-profil-bukme-makinasi-357738',
        kind: 'Ürün Grubu Referansı',
      },
    ],
  },
  'manuel-ferforje-spiral-bukme-makinesi': {
    alt: 'MEKANİKYA M30 — ~32 kg Lazer Kesim S355 Çelik Gövde, C45 Çelik Kalıp, Rulmanlı Sabit Makara, Uzatmalı T-Kollu Ağır Seri Spiral Bükme Makinesi',
    caption: 'MEKANİKYA M30 · ~32 kg S355 Çelik Gövde & C45 Kalıp',
    schematicSvg: '/images/metal-forming/manuel-ferforje-spiral-bukme-makinesi.svg',
    specs: [
      {
        label: 'Gövde ve ağırlık',
        value: '~32 kg (31,85 kg net) — 10 mm lazer kesim + abkant büküm S355MC kaide (440×340×65 mm) ve Ø250×16 mm S355 döner tabla',
      },
      {
        label: 'Kalıp malzemesi',
        value: '38 mm kalınlığında C45 çelik 2 kademeli spiral kalıp (0–225° iç kalıp + 225–450° sökülebilir dış kalıp)',
      },
      {
        label: 'Makara ve yataklama',
        value: 'SKF HK 2538 iğneli rulmanlı Ø50 mm C45 sabit baskı makarası ve merkezde SKF PCM 404450 E kompozit burç',
      },
      {
        label: 'Tahrik ve kol sistemi',
        value: '28×28 mm kare tahrik milli, Ø42,4×4 mm S355 600 mm T-kol ve bilyalı kilit pimli 1100 mm uzatma boruları',
      },
    ],
    variants: [
      {
        code: '01',
        title: '~32 kg lazer kesim S355 çelik gövde ve uzatmalı T-kol',
        description:
          'Dört köşeden tezgâha cıvatalanan ağır seri S355 lazer kesim çelik gövde, rulmanlı sabit makara yatağı ve yüksek torklu uzatmalı T-kol mekanizması.',
        whatsappTopic: 'MEKANİKYA M30 S355 çelik gövde ve uzatmalı T-kol',
      },
      {
        code: '02',
        title: 'C45 çelik spiral kalıp seti',
        description:
          'Küçük göbekten geniş ferforje kıvrımına geçebilmek için aşınmaya dayanıklı C45 çelikten işlenmiş iç çekirdek ve sökülebilir dış spiral kalıp segmentleri.',
        whatsappTopic: 'MEKANİKYA M30 C45 çelik spiral kalıp seti',
      },
      {
        code: '03',
        title: 'Özel kesit ve motif kalıbı geliştirme',
        description:
          'Kapı, korkuluk ve ferforje seri üretiminde kendi motif ölçünüzü tekrar hassasiyetiyle üretebilmek için numuneye özel C45 kalıp segmenti.',
        whatsappTopic: 'MEKANİKYA M30 özel motif kalıbı',
      },
    ],
    references: [
      {
        label: 'Cults3D — Manual Scroll Bending Machine (Ürün 30 · SBG-30 tipi 3B STEP CAD referansı)',
        url: 'https://cults3d.com/en/3d-model/tool/3d-cad-model-manual-scroll-bending-machine-for-decorative-metalwork',
        kind: 'CAD / Teknik Çizim Referansı',
      },
      {
        label: 'GizmoPlans — Scroll Bender & Picket Twister (Ürün 30 · İmalat ve montaj çizim referansı)',
        url: 'https://www.gizmoplans.com/product/scroll-bender-picket-twister/',
        kind: 'CAD / Teknik Çizim Referansı',
      },
    ],
  },
};

export const metalFormingProducts: InquiryProduct[] = [
  {
    id: 'manuel-silindir-sac-kivirma-makinesi',
    href: '/manuel-silindir-sac-kivirma-makinesi',
    title: 'Masaüstü Manuel Silindir Sac Kıvırma Makinesi',
    category: 'Metal Şekillendirme Makineleri',
    description:
      'İnce sac levhaları silindirik, konik veya kavisli formlara dönüştürmek için ön sac besleme tablalı, mandallı üst sıkıştırmalı ve tel kıvırma kanallı 3 toplu masaüstü manuel sac kıvırma makinesi. Sac kalınlığı ve genişliğinize göre özel teklif alın.',
    details: [
      'Alçak profilli 3 toplu (üç silindirli) gövde, kapalı yan dişli muhafazası ve ön sac kılavuz tablası',
      'Üstten L-mandallı sıkıştırma vidaları, arka yıldız volanlı kavis ayarı ve sağ uçta 3 tel kanalı',
      'Tezgâha veya mengeneye sabitlemeye uygun kompakt yapı; hedef çapa göre silindir değerlendirmesi',
    ],
    uses: [
      'Soba, baca ve havalandırma kanalı imalatı',
      'Kaporta, davlumbaz ve kavisli sac gövde işleri',
      'Küçük metal atölyeleri ve prototip üretimi',
    ],
    checks: [
      {
        title: 'Sac malzemesi ve kalınlık',
        text: 'DKP, galvaniz, paslanmaz veya alüminyum malzeme cinsi ile kalınlığı ve işlenecek maksimum sac genişliğini paylaşın.',
      },
      {
        title: 'Hedef silindir çapı ve kavis',
        text: 'Kıvrılacak en küçük silindir çapını veya kavis yarıçapını belirtin; silindir çapı ve açılabilir üst top ihtiyacı buna göre ele alınır.',
      },
      {
        title: 'Masaüstü yerleşim ve tel kanalı',
        text: 'Tezgâh üstü cıvatalı kullanım tercihini ve çubuk/tel halka kıvırma kanalı ihtiyacınızı ekleyin.',
      },
    ],
    fields: [
      { id: 'material', label: 'Sac malzemesi ve kalınlığı', kind: 'text', hint: 'DKP / galvaniz / paslanmaz ve kalınlık (mm)' },
      { id: 'sheetWidth', label: 'İşlenecek sac genişliği', kind: 'number', unit: 'mm', hint: 'Talep ettiğiniz çalışma genişliği (örn. 300, 500)' },
      { id: 'targetForm', label: 'Hedef çap / kavis ve kurulum tercihi', kind: 'text', hint: 'En küçük kıvırma çapı, açılabilir üst mil / tel kanalı' },
    ],
    note: 'Tasarım konsepti aşamasındadır; sabit çalışma genişliği, sac kalınlığı ve minimum kıvırma çapı bu sayfada taahhüt edilmez. Silindir paralelliği, mil dayanımı ve sıkışma güvenliği hedef parçaya göre mühendislik incelemesiyle belirlenir.',
    source: 'https://www.etsy.com/listing/4509853191/desktop-sheet-tube-rolling-machine',
  },
  {
    id: 'manuel-boru-ve-profil-bukme-makinesi',
    href: '/manuel-boru-ve-profil-bukme-makinesi',
    title: 'Manuel Kollu Kalıplı Boru Bükme Makinesi',
    category: 'Metal Şekillendirme Makineleri',
    description:
      'Yuvarlak metal boruları tornada işlenmiş değiştirilebilir oluklu kalıplar yardımıyla 0–120° ve 0–180° açılarda dirsek formunda büken; elektrik ve hidrolik piston gerektirmeyen, ayaklı stantlı ve uzun çekme kollu mekanik boru bükme makinesi.',
    details: [
      'Elektrik ve hidrolik sistem gerektirmeden uzun çekme koluyla (pull-around handle) çalışan tamamen mekanik yapı',
      'Kalıp ve tasarım düzenine göre 0–120° (TR1 referansı) veya 180° tam dönüşe kadar (Rorty #1 referansı) açısal dirsek bükümü',
      '19,05 mm (¾"), 22,2 mm (⅞"), 25,4 mm (1"), 31,8 mm (1¼"), daha küçük çaplar ve 48 mm sınıfına kadar değiştirilebilir kalıp imkânı',
      'Kullanılmadığında hızlıca demonte edilip kaldırılabilen dikey çelik stant ve tornada üretilebilir ek kalıp setleri',
    ],
    uses: [
      'Motosiklet şasisi, buggy, trike ve go-kart şasi boruları',
      'Metal mobilya üretimi ve günlük hassas boru büküm projeleri',
      'Kaynak ustaları, demir doğramacılar ve küçük atölyeler',
    ],
    checks: [
      {
        title: 'Boru dış çapı ve malzeme',
        text: 'Bükülecek hafif/mekanik çelik borunun dış çapını (örn. 19,05 mm ¾", 22,2 mm ⅞", 25,4 mm 1", 31,8 mm 1¼", daha küçük çaplar veya 48 mm\'ye kadar) ve et kalınlığını paylaşın.',
      },
      {
        title: 'Hedef bükme açısı ve yarıçap',
        text: 'İhtiyaç duyduğunuz bükme açısını (0–120° arası veya 180° tam dönüş) ve istenen büküm yarıçapını belirtin; kalıp geometrisi ve gerekli bükme kuvveti buna göre değerlendirilir.',
      },
      {
        title: 'Değiştirilebilir kalıp adedi ve stant tercihi',
        text: 'Tek bir boru çapı için mi yoksa farklı çaplardaki borular için ek değiştirilebilir bükme kalıbı setleriyle birlikte mi teklif istediğinizi bildirin.',
      },
    ],
    fields: [
      { id: 'section', label: 'Boru dış çapı ve et kalınlığı', kind: 'text', hint: 'Örn. 19,05 mm (¾"), 22,2 mm (⅞"), 25,4 mm (1"), 31,8 mm (1¼") veya Ø48 mm\'ye kadar' },
      { id: 'radius', label: 'Hedef bükme açısı ve yarıçap', kind: 'text', hint: 'Örn. 0–120° veya 180° tam büküm, istenen büküm yarıçapı' },
      { id: 'surface', label: 'Değiştirilebilir kalıp adedi ve kullanım alanı', kind: 'text', hint: 'İstenen kalıp çapları (motosiklet/buggy şasisi, metal mobilya, doğrama vb.)' },
    ],
    note: 'Rorty Tube Bender #1 (19,05–31,8 mm, 0–180°) ve TR1 / Free3D (48 mm\'ye kadar, 0–120°) kalıplı dirsek bükme referanslarına dayanır. Geniş çaplı yay, sera kemeri ve kutu profil çember işleri için "Manuel 3 Toplu Profil ve Boru Kıvırma Makinesi" sayfamızı inceleyebilirsiniz.',
    source: 'https://free3d.com/3d-model/tube-bender-5453.html',
  },
  {
    id: 'manuel-profil-ve-boru-kivirma-makinesi',
    href: '/manuel-profil-ve-boru-kivirma-makinesi',
    title: 'Manuel 3 Toplu Profil ve Boru Kıvırma Makinesi',
    category: 'Metal Şekillendirme Makineleri',
    description:
      'Kare ve dikdörtgen kutu profilleri, lamaları ve boruları geniş yay, sera kemeri veya tam çember formunda kıvırmak için kademeli çift çelik plaka, flanşlı rulman yatakları ve zincir tahrikli alt rulolara sahip 3 toplu manuel profil ve boru kıvırma makinesi.',
    details: [
      'Alt makara açıklığını kademeli ayarlamaya imkân tanıyan lazer kesim çift çelik yan plaka ve flanşlı rulman yatakları',
      'Üstten trapez vidalı T-kol baskısı, yan çevirme kolu ve alt iki ruloyu birlikte tahrik eden zincir-dişli sistemi',
      '20×20, 40×20, 40×40 ve 50×30 mm sınıfı kutu profiller ile lamalar için ayarlanabilir yan dayama bilezikleri',
      'Sera kemeri ve yuvarlak boru yayları için opsiyonel oluklu/radüslü boru makarası takımı',
    ],
    uses: [
      'Sera kemeri, sundurma, tente ve kavisli çatı makası imalatı',
      'Kutu profilden bahçe kapısı tacı, kamelya ve dekoratif çember üretimi',
      'Demir doğrama, ferforje ve çelik konstrüksiyon atölyeleri',
    ],
    checks: [
      {
        title: 'Kutu profil, lama veya boru kesiti',
        text: 'Kıvrılacak kutu profilin en × boy × et kalınlığı ölçüsünü (örn. 40×20×2 mm, 40×40×2 mm), lama ebadını veya boru dış çapını paylaşın.',
      },
      {
        title: 'İstenen yay yarıçapı veya çember çapı',
        text: 'Elde etmek istediğiniz en küçük kavis yarıçapını (örn. kemer açıklığı ve yüksekliği) belirtin; rulo eksen mesafesi buna göre değerlendirilir.',
      },
      {
        title: 'Bilezik veya özel boru makarası tercihi',
        text: 'Çoklu kutu profil için ayarlı burç/bilezik düzeni mi yoksa belirli bir yuvarlak boru çapına özel radüslü makara seti mi istediğinizi bildirin.',
      },
    ],
    fields: [
      { id: 'profileSection', label: 'Profil / boru kesiti ve et kalınlığı', kind: 'text', hint: 'Örn. 40×20×2 mm kutu profil, 40×40 profil, 30×5 lama veya Ø32 boru' },
      { id: 'arcRadius', label: 'Hedef yay / kemer veya çember ölçüsü', kind: 'text', hint: 'Örn. Sera kemeri açıklığı veya minimum kıvırma yarıçapı (mm)' },
      { id: 'rollerSetup', label: 'Makara / bilezik tercihi', kind: 'text', hint: 'Ayarlı kutu profil bileziği veya yuvarlak boru makara takımı' },
    ],
    note: 'Kutu profil, lama ve borularda geniş yay, kemer ve halka kıvırma içindir; dar açılı (90°–180°) dirsek bükümleri için "Manuel Kollu Kalıplı Boru Bükme Makinesi" modelimizi inceleyebilirsiniz.',
    source: 'https://grabcad.com/library/manual-pipe-bender-with-interchangeable-rollers-for-various-profiles-1',
  },
  {
    id: 'manuel-ferforje-spiral-bukme-makinesi',
    href: '/manuel-ferforje-spiral-bukme-makinesi',
    title: 'Manuel Ferforje Spiral Bükme Makinası',
    category: 'Metal Şekillendirme Makineleri',
    description:
      'MEKANİKYA M30 — ~32 kg Lazer Kesim S355 Çelik Gövde, C45 Çelik Kalıp, Rulmanlı Sabit Makara, Uzatmalı T-Kollu Ağır Seri Spiral Bükme Makinesi.',
    details: [
      '~32 kg toplam ağırlıkta lazer kesim S355 çelik gövde (döküm değil, ağır seri çelik konstrüksiyon)',
      'Aşınmaya ve yüksek bükme yüküne dayanıklı C45 çelik spiral kalıp',
      'Rulmanlı sabit makara ve yüksek torklu uzatmalı T-kol mekanizması',
    ],
    uses: [
      'Ferforje bahçe kapısı, pencere korkuluğu ve merdiven küpeştesi',
      'Metal mobilya, bahçe ekipmanı ve dekoratif tasarım atölyeleri',
      'Demir doğrama ustaları ve tekrarlı C / S motif üretimi',
    ],
    checks: [
      {
        title: 'Lama veya çubuk kesiti',
        text: 'Soğuk bükülecek düz lamanın genişlik × kalınlık ölçüsünü veya kare/yuvarlak dolu demir çapını paylaşın.',
      },
      {
        title: 'Spiral kademeleri ve dış çap',
        text: 'Küçük, orta ve büyük spiral dış ölçülerini veya mevcut C / S ferforje numunenizin fotoğrafını gönderin.',
      },
      {
        title: 'Tezgâh sabitleme ve kol dönüş alanı',
        text: 'Yatay manivela kolunun 360° rahat dönebileceği sağlam tezgâh veya dikme ayak kurulum tercihinizi belirtin.',
      },
    ],
    fields: [
      { id: 'material', label: 'Malzeme türü ve kesiti', kind: 'text', hint: 'Örn. 20×5 mm veya 30×6 mm lama, Ø10 çubuk vb.' },
      { id: 'shape', label: 'Spiral dış çapları ve motif tipi', kind: 'text', hint: 'C / S tipi ferforje, küçük-orta-büyük spiral çapları' },
      { id: 'workspace', label: 'Kalıp kademesi ve kurulum tercihi', kind: 'text', hint: '3 boy parçalı kalıp seti, tezgâh üstü veya ayaklı' },
    ],
    note: '~32 kg lazer kesim S355 çelik gövde, C45 çelik kalıp, rulmanlı sabit makara ve uzatmalı T-kollu ağır seri yapıdır; soğuk bükülecek maksimum lama/çubuk kesiti kalıp kademesine ve malzeme akma dayanımına göre teknik incelemeyle netleştirilir.',
    source: 'https://cults3d.com/en/3d-model/tool/3d-cad-model-manual-scroll-bending-machine-for-decorative-metalwork',
  },
];

export function isMetalFormingProduct(id: string): boolean {
  return metalFormingProducts.some((product) => product.id === id);
}

export function metalFormingImage(id: string) {
  const extra = metalFormingExtras[id];
  const versionSuffix =
    id === 'manuel-boru-ve-profil-bukme-makinesi'
      ? '?v=2'
      : id === 'manuel-ferforje-spiral-bukme-makinesi'
        ? '?v=3'
        : '';
  return {
    src: `/images/metal-forming/${id}.jpg${versionSuffix}`,
    alt: extra?.alt ?? 'Mekanikya metal şekillendirme makinesi tasarım konsepti',
    caption: extra?.caption ?? 'Mekanikya tasarım konsepti · Özel teklif',
  };
}
