export type IndustrialServiceSlug =
  | 'tel-orgu-ve-panel-cit-sistemleri'
  | 'demir-kapi-ve-korkuluk-sistemleri'
  | 'hayvancilik-ekipmanlari'
  | 'kamelya-ve-metal-bahce-mobilyalari'
  | 'sundurma-ve-celik-cati-garaj-sistemleri'
  | 'imalat-montaj'
  | 'bakim-onarim'
  | 'metal-dograma'
  | 'celik-merdiven-ve-platformlar'
  | 'proje-taahhut'
  | 'tersine-muhendislik-ve-talasli-imalat'
  | 'tersine-muhendislik-ve-teknik-cizim'
  | 'ozel-raf-ve-depo-sistemleri'
  | 'tesis-ici-tadilat-ve-sase'
  | 'makine-sase-ve-govdeleri'
  | 'metal-paletler'
  | 'metal-kasalar-ve-sepetler'
  | 'tasima-arabalari'
  | 'calisma-tezgahlari'
  | 'ev-ve-is-yeri-tadilati';

export interface IndustrialServiceItem {
  slug: IndustrialServiceSlug;
  href: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  cardSummary: string;
  image: string;
  imageAlt: string;
  imageNotice?: string;
  imagePlaceholders?: (string | null)[];
  galleryImages?: string[];
  paragraphs: string[];
  listTitle: string;
  items: string[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
  whatsappMessage: string;
}

export const industrialServicesOverview = {
  title: 'Merzifon Demir Doğrama, Metal İmalat ve Tadilat Hizmetleri',
  metaTitle: 'Merzifon Demir Doğrama, Sundurma, Çit, Tamirat ve Tadilat | Mekanikya',
  metaDescription:
    'Merzifon, Amasya ve çevresinde demir doğrama, çelik konstrüksiyon, sundurma ve çelik çatı, tel örgü ve panel çit, demir kapı ve korkuluk, bakım-onarım ve yerinde tamirat, ahır ve padok ekipmanları, SolidWorks 3D çizim ve tersine mühendislik ile ev ve iş yeri tadilatı.',
  introParagraphs: [
    'Mekanikya olarak standart makine ve ekipman satışımızın yanında; konutlar, işletmeler ve hayvancılık tesisleri için ölçüye özel metal çözümleri, ev ve iş yerleri için tadilat organizasyonu sunuyoruz.',
    'Yerinde keşiften teknik çizime, kaynaklı imalattan montaja kadar işin kapsamını birlikte belirliyor, Merzifon merkezli olarak Amasya ve çevresinde tek muhatap üzerinden çalışıyoruz.',
  ],
  cardLinkLabel: 'İNCELE',
  ctaTitle: 'İşinizi birlikte değerlendirelim.',
  ctaText:
    'İhtiyacınızı, iş yerinizin konumunu ve varsa fotoğraf veya ölçü bilgilerini bizimle paylaşın. İşin kapsamını değerlendirerek uygun keşif ve teklif sürecini belirleyelim.',
  ctaButton: "WhatsApp'tan İletişime Geç",
  whatsappMessage:
    'Merhaba, Merzifon hizmetleriniz hakkında fiyat teklifi almak istiyorum. İşin türü ve konumu: … Fotoğraf ve yaklaşık ölçüleri buradan paylaşabilirim.',
};

export const activeIndustrialServiceSlugs: readonly IndustrialServiceSlug[] = [
  'tel-orgu-ve-panel-cit-sistemleri',
  'demir-kapi-ve-korkuluk-sistemleri',
  'sundurma-ve-celik-cati-garaj-sistemleri',
  'bakim-onarim',
  'hayvancilik-ekipmanlari',
  'tersine-muhendislik-ve-teknik-cizim',
  'metal-dograma',
  'ev-ve-is-yeri-tadilati',
] as const;

export const industrialServices: IndustrialServiceItem[] = [
  {
    "slug": "ev-ve-is-yeri-tadilati",
    "href": "/hizmetler/ev-ve-is-yeri-tadilati",
    "title": "Ev ve İş Yeri Tadilatı",
    "metaTitle": "Merzifon Ev Tadilatı ve Yenileme Hizmetleri | Mekanikya",
    "metaDescription": "Merzifon'da ev, banyo, mutfak ve köy evi tadilatı. Usta organizasyonu, yerinde iş takibi ve yenileme uygulamalarının koordinasyonu.",
    "cardSummary": "Ev, daire, banyo, mutfak ve iş yerlerinin yenilenmesinde usta organizasyonu, uygulama koordinasyonu ve yerinde iş takibi.",
    "image": "/images/ev-ve-is-yeri-tadilati/01-ev-tadilati-saha-takibi.webp",
    "imageAlt": "Ev ve yapı tadilatı kapsamında tuğla duvar örme uygulaması",
    "galleryImages": [
      "/images/ev-ve-is-yeri-tadilati/02-banyo-yenileme.webp",
      "/images/ev-ve-is-yeri-tadilati/03-mutfak-yenileme.webp",
      "/images/ev-ve-is-yeri-tadilati/04-boya-badana-parke.webp",
      "/images/ev-ve-is-yeri-tadilati/05-koy-evi-yenileme.webp",
      "/images/ev-ve-is-yeri-tadilati/06-komple-daire-tadilati.webp"
    ],
    "imagePlaceholders": [
      null,
      "Banyo yenileme",
      "Mutfak yenileme",
      "Boya, badana ve parke uygulaması",
      null,
      "Komple daire tadilatı"
    ],
    "paragraphs": [
      "Mekanikya olarak ev, daire, müstakil yapı ve iş yerlerinin tadilat ve yenileme süreçlerinde usta organizasyonu, uygulama koordinasyonu ve yerinde iş takibi hizmeti sunuyoruz.",
      "Tadilat sürecinde farklı ustalarla ayrı ayrı görüşmek, işlerin başında beklemek ve uygulamaların ilerleyişini takip etmek zaman ve emek gerektirir. İhtiyaçların belirlenmesinden işin teslimine kadar süreci tek elden organize ediyor, uygulamaların ilgili ustalar tarafından gerçekleştirilmesini ve iş programına uygun ilerlemesini takip ediyoruz."
    ],
    "listTitle": "Hizmet kapsamımız",
    "items": [
      "Ev ve daire tadilatı",
      "Eski evlerin yenilenmesi",
      "Banyo ve mutfak tadilatı",
      "Köy ve müstakil ev tadilatı",
      "Duvar örme ve sıva yenileme işleri",
      "Boya ve badana uygulamaları",
      "Parke, fayans ve seramik uygulamaları",
      "Alçıpan ve asma tavan uygulamaları",
      "Su tesisatı yenileme işleri",
      "Çatı bakım ve onarım işleri",
      "Dükkân ve iş yeri yenileme",
      "Genel ev bakım ve tamirat işleri"
    ],
    "ctaTitle": "Tadilatınızın her aşamasında tek muhatap.",
    "ctaText": "İhtiyaçlarınıza uygun tadilat ve yenileme çözümleri için bizimle iletişime geçebilirsiniz.",
    "ctaButton": "WhatsApp üzerinden teklif alın",
    "whatsappMessage": "Merhaba, ev ve iş yeri tadilatı hizmetiniz için teklif almak istiyorum.\nKonum (il/ilçe):\nYapılacak işler:\nVarsa fotoğraf ve yaklaşık ölçüler:"
  },
  {
    "slug": "demir-kapi-ve-korkuluk-sistemleri",
    "href": "/hizmetler/demir-kapi-ve-korkuluk-sistemleri",
    "title": "Demir Kapı ve Korkuluk Sistemleri",
    "metaTitle": "Merzifon Demir Kapı, Bahçe Kapısı ve Korkuluk | Mekanikya",
    "metaDescription": "Merzifon ve Amasya'da demir kapı, sürgülü ve çift kanat bahçe kapısı, ferforje ve lazer kesim balkon, pencere ve merdiven korkuluğu imalatı. WhatsApp'tan fiyat teklifi alın.",
    "cardSummary": "Ölçüye özel demir bahçe kapısı, sürgülü ve çift kanat kapı, ferforje, krom ve lazer kesim korkuluk çözümleri.",
    "image": "/images/demir-kapi/dk-01-tr/uygulama.webp",
    "imageAlt": "Modern yatay profilli antrasit sürgülü demir bahçe kapısı, uygulama referansı",
    "paragraphs": [
      "Mekanikya olarak müşterilerimizin ihtiyaçları, talepleri, bütçeleri ve estetik tercihleri doğrultusunda demir kapı, depo kapısı, demir korkuluk ve korkuluk sistemlerine yönelik tasarım, projelendirme, imalat ve montaj çözümleri sunuyoruz.",
      "Talep edilen uygulamalar için yerinde keşif ve ölçülendirme yaparak ihtiyacınıza en uygun çözümü belirliyoruz. Projenin gereksinimlerine göre teknik hesaplamalar, üç boyutlu tasarımlar ve teknik çizimler hazırlıyor, imalat öncesinde uygulama detaylarını müşterilerimizle birlikte netleştiriyoruz.",
      "Kalite anlayışımız yalnızca nihai ürünü değil, malzeme seçiminden imalata, kalite kontrolünden montaj ve teslimata kadar tüm süreçleri kapsamaktadır.",
      "Küçük ölçekli bireysel taleplerden kapsamlı endüstriyel projelere kadar ihtiyaçlarınıza işlevsel, estetik ve ekonomik çözümler geliştirmeyi; tasarım, malzeme tedariki, imalat ve montaj süreçlerini tek çatı altında yürütmeyi amaçlıyoruz.",
      "Merzifon merkezli olarak Amasya, Suluova, Havza, Gümüşhacıköy ve çevresinde hizmet veriyoruz."
    ],
    "listTitle": "Sunduğumuz Demir Kapı ve Korkuluk Çözümlerinden Bazıları",
    "items": [
      "Demir bahçe kapıları",
      "Metal bahçe kapıları",
      "Sürgülü bahçe kapıları",
      "Çift kanatlı bahçe kapıları",
      "Otomatik bahçe kapıları",
      "Apartman giriş kapıları",
      "Ferforje kapılar",
      "Fabrika kapıları",
      "Depo kapısı ve endüstriyel depo kapıları",
      "Güvenlik kapıları",
      "Demir korkuluk ve balkon korkulukları",
      "Pencere korkulukları",
      "Duvar üstü korkuluklar",
      "Ferforje korkuluklar",
      "Lazer kesim dekoratif kapılar",
      "Lazer kesim korkuluklar",
      "Krom korkuluklar",
      "Merdiven korkulukları ve küpeşte sistemleri"
    ],
    "ctaTitle": "Projeniz için teklif alın.",
    "ctaText": "Konumunuzu, yaklaşık geçiş genişliğini, yüksekliği ve varsa örnek fotoğrafları paylaşın.",
    "ctaButton": "Fiyat Teklifi Al",
    "whatsappMessage": "Merhaba, demir kapı ve korkuluk sistemleri için fiyat teklifi almak istiyorum.\nUygulama türü:\nKonum (il/ilçe):\nYaklaşık ölçüler:\nManuel/otomatik (kapı ise):\nVarsa örnek fotoğraf:"
  },
{
  "slug": "tel-orgu-ve-panel-cit-sistemleri",
  "href": "/hizmetler/tel-orgu-ve-panel-cit-sistemleri",
  "title": "Tel Örgü ve Panel Çit Sistemleri",
  "metaTitle": "Merzifon Çit Çevirme, Bahçe Çiti ve Panel Çit Fiyatları | Mekanikya",
  "metaDescription": "Merzifon ve Amasya'da bahçe çiti fiyatları ve çit çevirme fiyatları için tel örgü, galvaniz panel çit ve çim çit keşif, montaj ve özel fiyat teklifi alın.",
  "cardSummary": "Bahçe çiti, arazi çit çevirme, tel örgü, panel çit ve çim çit çözümleri; yerinde keşif ve projeye özel fiyat teklifi.",
  "image": "/images/tel-orgu/saha-fotografi.jpeg",
  "imageAlt": "Panel çit ve yeşil çim çit rulolarının bulunduğu saha fotoğrafı",
  "galleryImages": [
    "/images/tel-orgu/cim-cit-saha.webp",
    "/images/tel-orgu/fabrika.webp"
  ],
  "paragraphs": [
    "Mekanikya Endüstriyel olarak bahçeler, tarım arazileri, müstakil konutlar ve sanayi tesisleri için kullanım amacına ve bütçeye uygun bahçe çiti ve çevre çit çevirme çözümleri geliştiriyoruz. Çevrilecek alanın özelliklerini ve güvenlik ihtiyacınızı belirleyerek tel örgü, galvaniz panel çit ve çim çit seçenekleri arasından sahanıza uygun sistemi seçiyoruz.",
    "Gerektiğinde yerinde keşif ve ölçülendirme yapıyoruz. Arazi eğimi, mevcut beton duvarlar, direk yerleşimi ve araç geçişleri gibi sahaya özgü koşulları dikkate alarak çit hattını ve montaj yöntemini belirliyoruz. Teknik çizim gereken uygulamalarda önerdiğimiz çözümü teklifimizle birlikte sunuyoruz.",
    "Bahçe çiti fiyatları ve çit çevirme fiyatları; toplam hat uzunluğu, istenen yükseklik, seçilen tel örgü veya panel çit tipi, zemin ya da duvar üstü montaj durumu ve kapı ihtiyacına göre projeye özel hesaplanır. Teklifimizde kullanılacak malzemeleri, montaj kapsamını ve teslim koşullarını açıkça belirtir; malzeme tedarikinden montaj ve uygulama kontrolüne kadar işi tek elden organize ederiz.",
    "Merzifon merkezli olarak Amasya, Suluova, Havza, Gümüşhacıköy ve çevresindeki tel örgü, panel çit montajı ve bahçe çiti ihtiyaçlarınız için konumunuzu, yaklaşık çit uzunluğunu ve varsa alanın fotoğraflarını WhatsApp üzerinden paylaşarak güncel fiyat teklifi alabilirsiniz."
  ],
  "listTitle": "Sunduğumuz Tel Örgü, Panel Çit ve Bahçe Çiti Çözümlerinden Bazıları",
  "items": [
    "Bahçe çiti ve müstakil konut çevre çiti uygulamaları",
    "Arazi, tarla ve bağ-bahçe çit çevirme sistemleri",
    "Galvaniz ve PVC kaplı tel örgü montajı",
    "Galvaniz panel çit sistemleri ve panel çit montajı",
    "Beton bahçe duvarı üstü panel çit uygulamaları",
    "Yeşil çim çit (dekoratif çit) uygulamaları",
    "Fabrika, depo ve sanayi tesisi çevre güvenliği çitleri",
    "Çit direği, gergi teli, payanda ve kelepçe montajı",
    "Çit hattına uyumlu bahçe ve araç giriş kapısı entegrasyonu"
  ],
  "ctaTitle": "",
  "ctaText": "",
  "ctaButton": "Fiyat Teklifi Al",
  "whatsappMessage": "Merhaba, bahçe çiti ve çit çevirme fiyatları hakkında teklif almak istiyorum.\nÇit türü (tel örgü / panel çit / çim çit):\nKonum (il/ilçe):\nYaklaşık hat uzunluğu (metre):\nİstenen yükseklik:\nZemin durumu (toprak / beton duvar üstü):"
},
  {
    slug: 'kamelya-ve-metal-bahce-mobilyalari',
    href: '/hizmetler/kamelya-ve-metal-bahce-mobilyalari',
    title: 'Kamelya, Metal Piknik Masası ve Bahçe Mobilyaları',
    metaTitle: 'Merzifon Kamelya, Piknik Masası ve Bahçe Mobilyaları | Mekanikya',
    metaDescription: "Merzifon, Amasya ve Suluova'da özel ölçü metal kamelya, piknik masası, park bankı ve çelik bahçe mobilyaları için imalat ve montaj teklifleri.",
    cardSummary: 'Özel ölçü çelik kamelya, metal ayaklı piknik masası ve bahçe bankları.',
    image: '/images/kamelya-bahce/kamelya-ornek.webp',
    imageAlt: 'Big Spring State Park’ta beşik çatılı açık piknik alanı',
    paragraphs: [
      'Bahçeler, işletmeler, fabrikalar, siteler ve sosyal alanlar için özel ölçü metal kamelya, piknik masası ve bahçe mobilyaları çözümleri sunuyoruz.',
      'Kullanım alanınıza, istediğiniz ölçülere ve bütçenize göre metal taşıyıcı, oturma yüzeyi, boya ve çatı kaplama seçeneklerini değerlendirerek teklif hazırlıyoruz.',
      'Merzifon, Amasya, Suluova ve çevresinde tekil veya toplu siparişler için bizimle iletişime geçebilirsiniz.',
    ],
    listTitle: 'Uygulama seçenekleri',
    items: ['Çelik konstrüksiyon kamelyalar', 'Metal ayaklı ahşap piknik masaları', 'Tamamen metal piknik masaları', 'Bahçe ve park bankları', 'Fabrika personel dinlenme alanları', 'Açık alan oturma grupları'],
    ctaTitle: 'Ölçüye özel teklif',
    ctaText: 'Ürün tipini, adedi, ölçüleri ve uygulama yerini paylaşın.',
    ctaButton: 'Ölçüye Özel Fiyat Teklifi Al',
    whatsappMessage: 'Merhaba, kamelya / metal piknik masası / bahçe mobilyası için fiyat teklifi almak istiyorum.\n\nÜrün:\nAdet:\nYaklaşık ölçüler:\nİl / İlçe:\nVarsa örnek ürün görseli:',
  },
  {
    slug: 'sundurma-ve-celik-cati-garaj-sistemleri',
    href: '/hizmetler/sundurma-ve-celik-cati-garaj-sistemleri',
    title: 'Sundurma ve Çelik Çatı / Garaj Sistemleri',
    metaTitle: 'Merzifon Sundurma ve Çelik Çatı İmalatı | Garaj, Otopark ve Sundurma Sistemleri',
    metaDescription: 'Mekanikya; Merzifon, Amasya, Suluova ve çevresinde kapı üstü sundurma, pencere üstü sundurma, açık garaj, sandviç panel çatı, pergola ve veranda kapatma sistemleri imalatı yapar.',
    cardSummary: 'Özel ölçü araç sundurması, bina giriş sundurması ve açık alanlar için çelik çatı imalatı.',
    imageNotice: 'Bu beş görsel, farklı uygulamaları göstermek için Wikimedia Commons’tan seçilmiştir. Mekanikya’nın tamamladığı projeleri göstermez.',
    image: '/images/sundurma/Carport_with_storage.webp',
    imageAlt: 'Kapalı depo bölümü bulunan metal araç sundurması',
    galleryImages: [
      '/images/sundurma/Design_Rows_Carport.webp',
      '/images/sundurma/Single_Carport_with_storeroom.webp',
      '/images/sundurma/Carport_In_Front_Of_Garages.webp',
      '/images/sundurma/Metal_Roof.webp',
    ],
    paragraphs: [
      'Mekanikya olarak fabrika, işletme, müstakil yapı, site ve açık alanlar için sundurma, çelik çatı ve metal garaj sistemleri imal ediyoruz. İhtiyaca göre tek araçlık veya çok araçlık açık garaj ve otopark üstü sundurmalar, kapı üstü sundurma ve pencere üstü sundurma uygulamaları, yükleme alanı üzeri koruyucu çatılar, pergola, veranda kapatma ve depo üstü çelik çatı çözümleri hazırlıyoruz.',
      'Projelerimizi kullanım alanına ve ölçünüze göre planlıyor; taşıyıcı sistemi, kaplama tipi ve uygulama detaylarını sahaya uygun şekilde belirliyoruz. Kutu profil, çelik konstrüksiyon, sandviç panel çatı, trapez sac, polikarbon ve benzeri kaplama seçenekleriyle hem dayanıklı hem de uzun ömürlü çözümler sunuyoruz. Talebe göre yerinde ölçü, imalat ve montaj desteği veriyoruz.',
      'Merzifon başta olmak üzere Amasya, Suluova, Havza, Gümüşhacıköy, Çorum, Samsun ve Tokat çevresindeki müşteriler için; işletme giriş sundurmaları, araç üzeri çelik sundurmalar, bahçe ve açık alan kapamaları ile özel ölçü çelik çatı uygulamalarında teklif hazırlayabiliyoruz.',
    ],
    listTitle: 'Uygulama alanları',
    items: [
      'Araç sundurmaları ve açık garaj sistemleri',
      'Kapı üstü sundurma ve bina girişleri',
      'Pencere üstü sundurma uygulamaları',
      'Sandviç panel çatı ve trapez sac kaplamalar',
      'Pergola ve veranda kapatma sistemleri',
      'Yükleme alanları ve açık saha çatıları',
    ],
    ctaTitle: 'Keşif ve teklif',
    ctaText: 'Uygulama yerini ve yaklaşık ölçüleri paylaşın.',
    ctaButton: 'WhatsApp’tan teklif al',
    whatsappMessage: 'Merhaba, sundurma / çelik çatı / garaj sistemi için fiyat teklifi almak istiyorum. Uygulama yeri: [il/ilçe], yaklaşık ölçü: [ölçü], kullanım amacı: [araç üstü / bina girişi / depo önü / açık alan]. Mümkünse keşif ve teklif için dönüş yapabilir misiniz?',
  },
  {
    slug: 'bakim-onarim',
    href: '/hizmetler/bakim-onarim',
    title: 'Bakım, Onarım ve Yerinde Tamirat',
    metaTitle: 'Merzifon Bakım, Onarım ve Yerinde Kaynak Tamiratı | Mekanikya',
    metaDescription:
      'Merzifon ve çevresinde mekanik bakım, yerinde kaynak tamiri, çatı oluk tamiri, kapı/menteşe onarımı, rulman değişimi ve arıza onarımı için Mekanikya ile iletişime geçin.',
    cardSummary:
      'Yerinde kaynak tamiri, çatı oluk tamiri, mekanik bakım, rulman değişimi ve arıza onarımı.',
    image: '/images/ozel-mil-ve-saftlar.png',
    imageAlt: 'Mekanikya makine bakım, mil ve mekanik parça onarım çözümleri',
    galleryImages: [
      '/images/bronz-ve-celik-burclar.png',
      '/images/sanayi-bicaklari.png',
      '/images/fason-talasli-imalat.png',
      '/images/rulolu-destek-sehpasi.png',
    ],
    paragraphs: [
      'Üretim hatlarında ve makinelerde meydana gelen mekanik arızaların giderilmesi, ekipmanların yeniden çalışır duruma getirilmesi ve planlı mekanik bakım ihtiyaçları için çözüm sunuyoruz. Gerektiğinde yerinde inceleme yaparak arızanın kaynağını ve müdahale kapsamını belirliyoruz.',
      'Üretim tesislerinin yanında iş yerleri, depolar ve müstakil yapılar için yerinde kaynak tamiri, çatı oluk tamiri, kapı/menteşe onarımı ve rulman değişimi işlerinde hızlı ön değerlendirme ve planlı saha müdahalesi sağlıyoruz.',
      'Onarım, parça değişimi, ölçülendirme ve gerekli imalat çalışmalarını işin ihtiyacına göre planlıyoruz. Bakım çalışmalarını tesisinizin üretim ve duruş programını dikkate alarak yürütmeyi hedefliyoruz.',
      'Merzifon, Amasya ve çevresinde bakım ve tamirat sürecinin keşif, parça temini ve uygulama aşamalarını tek muhatap üzerinden koordine ediyoruz.',
    ],
    listTitle: 'Sunduğumuz Bakım, Onarım ve Yerinde Tamirat Hizmetlerinden Bazıları',
    items: [
      'Fabrika ve tesis makinelerinde mekanik arıza tespiti ve giderme',
      'Yerinde kaynak tamiri ve metal aksam güçlendirme',
      'Çatı oluk tamiri ve sac birleşim noktalarının onarımı',
      'Kapı/menteşe onarımı, sürgü ve kilit karşılığı ayarlama',
      'Konveyörlerin mekanik bakım ve onarımı',
      'Rulman değişimi, yatak ve burç yenileme',
      'Mil, kaplin, kasnak ve zincir-dişli mekanizmalarının kontrolü',
      'Aşınmış veya hasarlı mekanik parçaların onarımı ve yenilenmesi',
      'Makine mekanik aksamının sökülmesi, kontrolü ve yeniden montajı',
      'Mekanik bağlantıların ve hareketli parçaların kontrolü',
      'Konveyör ve makine mekanizmalarında mekanik ayar çalışmaları',
      'Planlı üretim duruşlarında mekanik bakım çalışmaları',
      'Ölçüye özel yedek parça ihtiyaçlarının belirlenmesi ve imalat koordinasyonu',
    ],
    ctaTitle: 'Makinenizdeki arızayı birlikte değerlendirelim.',
    ctaText:
      'Makine türünü, arıza belirtilerini ve tesisinizin konumunu paylaşın. Varsa fotoğraf ve videolar üzerinden ön değerlendirme yaparak gerekli keşif ve bakım kapsamını belirleyelim.',
    ctaButton: "WhatsApp'tan Bakım Teklifi Al",
    whatsappMessage:
      'Merhaba, Mekanikya internet sitenizdeki Bakım Onarım hizmeti hakkında teklif almak istiyorum. Makine/ekipman: … / Arıza veya bakım ihtiyacı: … / Tesis konumu: …',
  },
  {
    slug: 'imalat-montaj',
    href: '/hizmetler/imalat-montaj',
    title: 'Özel Metal İmalat ve Montaj',
    metaTitle: 'Merzifon Kaynak ve Özel Metal İmalat | Mekanikya',
    metaDescription:
      "Merzifon ve Amasya'da kaynak, profil ve sac işçiliği, özel metal parça imalatı ve montaj ihtiyaçlarınız için Mekanikya'dan teklif alın.",
    cardSummary: 'İhtiyaca ve ölçüye özel çelik konstrüksiyon, tesis içi metal tadilat, makine ekipmanı imalatı ve saha montajı.',
    image: '/images/fason-kaynak-isleri.png',
    imageAlt: 'Mekanikya ölçüye özel kaynaklı çelik imalat ve saha montaj hizmeti',
    galleryImages: [
      '/images/e001/e001-hero.jpg',
      '/images/e005/e005-hero.jpg',
      '/images/kaynak-masasi.png',
      '/images/e003/e003-hero.jpg',
    ],
    paragraphs: [
      'Tesisinizin çalışma alanına ve kullanım ihtiyacına uygun çelik konstrüksiyon, tesis içi metal tadilatlar, ekipman kaideleri ve yardımcı endüstriyel donanımlar için ölçüye özel imalat çözümleri sunuyoruz. Mevcut teknik resimleriniz üzerinden veya gerektiğinde yerinde ölçü alarak çalışıyoruz.',
      'İmalat öncesinde ölçüleri, malzeme özelliklerini, bağlantı detaylarını ve kullanım koşullarını belirliyoruz. Gerekli teknik çizim ve hesapları işin kapsamına göre hazırlıyor veya ilgili uzmanlarla koordine ediyoruz.',
      'Atölye imalatından saha montajına kadar süreci planlayarak Merzifon, Amasya ve çevresindeki müşterilerimize tek muhatap üzerinden hizmet sunuyoruz.',
    ],
    listTitle: 'Sunduğumuz İmalat & Montaj Hizmetlerinden Bazıları',
    items: [
      'Çelik merdiven ve erişim merdiveni imalatı',
      'Makine bakım ve çalışma platformları',
      'Endüstriyel korkuluk ve erişim güvenliği ekipmanları',
      'Makine şasesi, taşıyıcı gövde ve ekipman kaideleri',
      'Kaynaklı çelik konstrüksiyon ve özel metal imalatlar',
      'Endüstriyel çalışma tezgâhları ve atölye ekipmanları',
      'İhtiyaca özel profil, boru ve malzeme depolama rafları',
      'Konveyör taşıyıcıları ve yardımcı konstrüksiyonlar',
      'Makine koruyucuları ve mekanik muhafaza imalatı',
      'İmal edilen ekipmanların saha montajı ve mekanik bağlantıları',
    ],
    ctaTitle: 'Ölçünüze uygun imalat için teklif alın.',
    ctaText:
      'İhtiyacınızı, yaklaşık ölçüleri, kullanım amacını ve montaj konumunu bizimle paylaşın. Gerekli durumlarda yerinde keşif yaparak imalat ve montaj kapsamını netleştirelim.',
    ctaButton: "WhatsApp'tan İmalat Teklifi Al",
    whatsappMessage:
      'Merhaba, Mekanikya internet sitenizdeki Özel Metal İmalat ve Montaj hizmeti hakkında teklif almak istiyorum. İhtiyaç duyduğumuz ürün/ekipman: … / Yaklaşık ölçüler ve adet: … / Montaj konumu: …',
  },
  {
    slug: 'proje-taahhut',
    href: '/hizmetler/proje-taahhut',
    title: 'Özel Mekanik Tasarım ve İmalat',
    metaTitle: 'Merzifon Özel Makine Tasarımı ve İmalatı | Mekanikya',
    metaDescription:
      'İhtiyacınıza özel mekanik tasarım, makine ve ekipman geliştirme, CAD modelleme ve siparişe özel imalat çözümleri.',
    cardSummary:
      'İhtiyacın belirlenmesinden teknik projelendirme ve saha uygulamasına kadar bütünleşik mekanik çözümler.',
    image: '/images/sac-levha-tasima-arabasi-teknik-cizim.png',
    imageAlt: 'Mekanikya endüstriyel mekanik projelendirme ve teknik çizim çözümleri',
    galleryImages: [
      '/images/sac-levha-tasima-arabasi-cad.png',
      '/images/e001/e001-teknik.png',
      '/images/e005/e005-teknik.png',
      '/images/e003/e003-teknik.png',
    ],
    paragraphs: [
      'Üretim tesislerinde ihtiyaç duyulan mekanik düzenlemeler, ekipman yerleşimleri ve özel imalat projeleri için keşiften uygulamaya uzanan bir çalışma süreci sunuyoruz. Mevcut saha koşullarını, kullanım ihtiyacını ve müşterimizin beklentilerini birlikte değerlendiriyoruz.',
      'Projenin teknik çizimlerini, gerekli hesap ve malzeme ihtiyaçlarını işin niteliğine göre hazırlıyor veya yetkin uzmanlarla koordine ediyoruz. İmalat, tedarik ve saha uygulamasını üzerinde anlaşılmış iş kapsamına göre planlıyoruz.',
      'Saha çalışmalarında tesisin iş sağlığı ve güvenliği kurallarını, gerekli izinleri ve çalışma koşullarını dikkate alıyoruz. Uygun kapsamdaki projelerde imalat ve montaj dahil anahtar teslim çalışma modeli sunarak süreci tek muhatap üzerinden yürütüyoruz.',
    ],
    listTitle: 'Sunduğumuz Proje & Taahhüt Hizmetlerinden Bazıları',
    items: [
      'Yerinde saha keşfi ve mekanik ihtiyaç analizi',
      'Endüstriyel ekipman ve çalışma alanlarının mekanik projelendirilmesi',
      '3D CAD modelleri ve uygulamaya yönelik teknik resimler',
      'Malzeme seçimi ve malzeme listelerinin hazırlanması',
      'Gerekli teknik ve taşıyıcı sistem hesaplarının yetkin uzmanlarla koordinasyonu',
      'Mevcut makine ve tesislerde mekanik revizyon projeleri',
      'Makine, konveyör ve yardımcı ekipman yerleşimlerinin planlanması',
      'Projeye özel çelik ve mekanik ekipman imalatının koordinasyonu',
      'Tesisin İSG kuralları ve çalışma izinleri doğrultusunda saha montajının planlanması',
      'Uygun kapsamlı işlerde uygulama, teslim öncesi kontroller ve anahtar teslim koordinasyonu',
    ],
    ctaTitle: 'Projenizi sahadan uygulamaya birlikte planlayalım.',
    ctaText:
      'İhtiyacınızı, mevcut saha koşullarını ve hedeflediğiniz sonucu paylaşın. Keşif, projelendirme, imalat ve montaj kapsamını birlikte belirleyerek projenize uygun teklif hazırlayalım.',
    ctaButton: "WhatsApp'tan Proje Teklifi Al",
    whatsappMessage:
      'Merhaba, Mekanikya internet sitenizdeki Özel Mekanik Tasarım ve İmalat hizmeti hakkında teklif almak istiyorum. Proje konusu: … / Tesis konumu: … / Beklenen çalışma kapsamı: …',
  },
  {
    slug: 'tersine-muhendislik-ve-teknik-cizim',
    href: '/hizmetler/tersine-muhendislik-ve-teknik-cizim',
    title: 'SolidWorks 3D Çizim ve Tersine Mühendislik',
    metaTitle: 'Tersine Mühendislik, CAD Modelleme ve Teknik Çizim | Mekanikya',
    metaDescription:
      'Numuneden SolidWorks 3D modelleme, 2D imalat teknik resmi, tersine mühendislik ve montaj şablonu çizimi (Merzifon ve Türkiye geneli).',
    cardSummary:
      'SolidWorks 3D modelleme, 2D teknik resim, numuneden tersine mühendislik ve montaj şablonu çizimi (Merzifon ve Türkiye geneli).',
    image: '/images/fason-talasli-imalat.png',
    imageAlt: 'Kumpas ve mikrometre ile hassas parça ölçümü ve tersine mühendislik',
    paragraphs: [
      'Elinizde teknik çizim olmasa da kırık, deforme veya üreticisi bulunamayan parçaların numunesinden ya da fotoğrafından yola çıkarak imalata hazır 3D CAD modelleri ve 2D teknik resimler üretiyoruz.',
      'Merzifon ve Türkiye geneli için SolidWorks 3D modelleme, montaj şablonu çizimi, toleranslandırma ve tersine mühendislik desteği sunuyoruz.',
    ],
    listTitle: 'Tersine Mühendislik ve CAD Hizmetlerimiz',
    items: [
      'Fiziksel numuneden 3D CAD katı modelleme (STEP, IGES, DXF)',
      'İmalata hazır toleranslandırılmış 2D teknik resim hazırlama',
      'Kırık, deforme veya aşınmış parçanın orijinal geometrisini çıkarma',
      'Montaj şablonu, geçme toleransları ve mekanik dayanım optimizasyonu',
    ],
    ctaTitle: 'Numune veya çizim ihtiyacınızı birlikte değerlendirelim.',
    ctaText:
      'Parçanın fotoğrafını veya yaklaşık ölçülerini paylaşın; ilk teknik değerlendirmeyi hemen yapalım.',
    ctaButton: "WhatsApp'tan Fotoğraf Gönder",
    whatsappMessage:
      'Merhaba, SolidWorks 3D çizim ve tersine mühendislik hizmetiniz hakkında bilgi ve teklif almak istiyorum.',
  },
  {
    slug: 'tersine-muhendislik-ve-talasli-imalat',
    href: '/hizmetler/tersine-muhendislik-ve-talasli-imalat',
    title: 'Tersine Mühendislik & Talaşlı İmalat',
    metaTitle: 'Merzifon Torna, Talaşlı İmalat ve Makine Parçaları | Mekanikya',
    metaDescription:
      "Merzifon'da numuneden parça modelleme, torna ve freze işlemleri, özel makine yedek parçaları ve talaşlı imalat koordinasyonu için teklif alın.",
    cardSummary: 'Numuneden teknik çizim, ölçüye özel yedek parça ve CNC torna/freze imalatı.',
    image: '/images/fason-talasli-imalat.png',
    imageAlt: 'Mekanikya tersine mühendislik, CNC torna ve freze talaşlı imalat hizmeti',
    galleryImages: [
      '/images/cnc-torna-yumusak-ayak.png',
      '/images/cnc-torna-yumusak-ayak-teknik-cizim.png',
      '/images/ozel-mil-ve-saftlar.png',
      '/images/bronz-ve-celik-burclar.png',
    ],
    paragraphs: [
      'Teknik resmi bulunmayan, aşınmış veya temininde güçlük yaşanan makine parçaları için numuneden yeniden tasarım ve imalat çözümleri sunuyoruz. Parçanın ölçülerini, bağlantı yüzeylerini ve çalışma koşullarını inceleyerek üretime uygun 3D CAD modeli ve 2D teknik resim hazırlıyoruz.',
      'Malzeme, tolerans, yüzey kalitesi ve gerekli işlemleri parçanın görevine göre belirliyoruz. CNC torna, freze ve diğer talaşlı imalat işlemlerini işin gereksinimlerine uygun atölyelerle koordine ediyoruz.',
      'Tek parça veya küçük seri yedek parça ihtiyaçlarında ölçülendirme, çizim, imalat ve teslim sürecini tek muhatap üzerinden yürütüyoruz. Aşınma veya hasar nedeniyle belirsiz kalan kritik ölçüler ve malzeme özellikleri imalat öncesinde ayrıca değerlendirilir.',
    ],
    listTitle: 'Sunduğumuz Tersine Mühendislik & Talaşlı İmalat Hizmetlerinden Bazıları',
    items: [
      'Numuneden mekanik parça ölçülendirme',
      'Mevcut parçaların 3D CAD modellerinin hazırlanması',
      'İmalata yönelik 2D teknik resimlerin hazırlanması',
      'Aşınmış parçaların ölçü ve bağlantı detaylarının değerlendirilmesi',
      'CNC ve konvansiyonel torna işlemlerinin koordinasyonu',
      'CNC ve konvansiyonel freze işlemlerinin koordinasyonu',
      'Ölçüye özel mil, burç, pim ve flanş imalatı',
      'Özel ara parçalar, bağlantı elemanları ve adaptör imalatı',
      'Tek adet ve küçük seri mekanik yedek parça imalatı',
      'Eski makinelerin mekanik restorasyonu için parça yenileme çalışmaları',
      'İşlenen parçaların belirlenen ölçü ve toleranslara göre kontrolünün koordinasyonu',
    ],
    ctaTitle: 'Numunenizden yedek parça üretimini değerlendirelim.',
    ctaText:
      'Parçanın fotoğrafını, yaklaşık ölçülerini, adet bilgisini ve hangi makinede kullanıldığını paylaşın. Numune veya teknik resim üzerinden imalat yöntemini ve teklif kapsamını belirleyelim.',
    ctaButton: "WhatsApp'tan Parça İmalat Teklifi Al",
    whatsappMessage:
      'Merhaba, Mekanikya internet sitenizdeki Tersine Mühendislik & Talaşlı İmalat hizmeti hakkında teklif almak istiyorum. Parça adı/görevi: … / Adet: … / Numune veya teknik resim durumu: …',
  },
  {
    slug: 'metal-dograma',
    href: '/hizmetler/metal-dograma',
    title: 'Çelik Konstrüksiyon ve Metal Doğrama',
    metaTitle: 'Merzifon Demir Doğrama, Çelik Konstrüksiyon ve Kaynakçı | Mekanikya',
    metaDescription:
      "Merzifon ve Amasya'da demir doğrama, çelik konstrüksiyon, demirci ve kaynakçı hizmetleri; gazaltı kaynak, argon (TIG) kaynak, alüminyum kaynak, sac/lazer kesim ve abkant büküm için teklif alın.",
    cardSummary:
      'Atölye, depo ve üretim alanları için ölçüye özel çelik konstrüksiyon, metal bölme panelleri, çerçeve ve yapısal doğrama imalatları.',
    image: '/images/fason-kaynak-isleri.png',
    imageAlt: 'Merzifon atölyemizde çelik konstrüksiyon ve metal doğrama kaynak işçiliği',
    galleryImages: [
      '/images/e001/e001-hero.jpg',
      '/images/e002/e002-hero.jpg',
      '/images/e003/e003-hero.jpg',
      '/images/e004/e004-hero.jpg',
    ],
    paragraphs: [
      'Mekanikya olarak müşterilerimizin ihtiyaçlarına göre araç garajı, depo, atölye ve yardımcı yapılar için özel ölçülü çelik konstrüksiyon ve metal doğrama çözümleri sunuyoruz. Kullanım amacı, saha koşulları ve müşteri talepleri doğrultusunda yerinde keşif, ölçülendirme ve projelendirme yaparak taşıyıcı sistem, profil kesitleri ve bağlantı detaylarını mühendislik hesaplarına göre belirliyoruz.',
      'Atölyemizde deneyimli demirci ve kaynakçı ekibimizle demir doğrama, gazaltı kaynak, argon (TIG) kaynak ve alüminyum kaynak işlerinin yanında sac/lazer kesim ve abkant büküm gerektiren özel parça ve gövde imalatlarını tek çatı altında yürütüyoruz.',
      'İş yeri ve depo içi metal bölme panelleri, tel veya sac seperatör sistemleri, çelik çatı makasları, özel ölçü metal çerçeve, kapak ve menhol imalatları ile mevcut yapısal doğramaların kaynaklı güçlendirme işlerini yürütüyoruz.',
      'Bahçe seraları ve küçük ölçekli tarımsal üretim alanları için mevcut açıklığa göre uyarlanabilir, tek kanatlı menteşeli metal sera kapısı imalat taleplerini değerlendiriyoruz. Kaplama ve montaj detayları ihtiyaca göre belirlenir.',
      'Merzifon, Amasya ve çevresinde yapısal metal doğrama ve çelik konstrüksiyon ihtiyaçlarınızda müşteriye özel tasarım, malzeme tedariki ve montaj organizasyonunu tek muhatap üzerinden planlıyoruz.',
    ],
    listTitle: 'Sunduğumuz Çelik Konstrüksiyon ve Metal Doğrama İşlerinden Bazıları',
    items: [
      'Çelik konstrüksiyon sistemleri',
      'Demir konstrüksiyon sistemleri',
      'Demir doğrama ve ölçüye özel demirci işleri',
      'Gazaltı kaynak, argon (TIG) kaynak ve alüminyum kaynak uygulamaları',
      'Sac/lazer kesim ve abkant büküm parça imalatı',
      'Deneyimli kaynakçı ekibiyle atölye ve saha kaynak işleri',
      'Çelik garaj konstrüksiyonları',
      'Çelik depo konstrüksiyonları',
      'Çelik atölye konstrüksiyonları',
      'Özel ölçülü çelik profil iskeletleri',
      'İş yeri ve depo içi metal bölme ve tel/sac pano sistemleri',
      'Çelik çatı makası, pergole ve taşıyıcı konstrüksiyon ayakları',
      'Özel ölçü metal çerçeve, kapak, mazgal ve menhol imalatı',
      'Metal sera kapıları ve mevcut sera girişlerinin yenilenmesi',
      'Atölye ve depo girişleri için yardımcı taşıyıcı doğrama konstrüksiyonları',
      'Mevcut metal doğrama ve bağlantı elemanlarının kaynaklı tamir ve güçlendirmesi',
      'Astar ve endüstriyel boya uygulamalarıyla saha montaj organizasyonu',
    ],
    ctaTitle: 'Çelik konstrüksiyon ve metal doğrama işiniz için ölçü paylaşın.',
    ctaText:
      'Yaptırmak istediğiniz doğrama işinin fotoğrafını, yaklaşık ölçülerini ve konumunu paylaşın. Yerinde keşif veya ön ölçülendirme ile uygun profil ve fiyat teklifini hazırlayalım.',
    ctaButton: "WhatsApp'tan Doğrama Teklifi Al",
    whatsappMessage:
      'Merhaba, Mekanikya internet sitenizdeki Çelik Konstrüksiyon ve Metal Doğrama hizmeti hakkında teklif almak istiyorum. İşin türü: … / Yaklaşık ölçüler: … / Konum: …',
  },
  {
    slug: 'celik-merdiven-ve-platformlar',
    href: '/hizmetler/celik-merdiven-ve-platformlar',
    title: 'Çelik Merdiven & Platformlar',
    metaTitle: 'Merzifon ve Amasya Çelik Merdiven, Demir Merdiven ve Platform | Mekanikya',
    metaDescription:
      'Merzifon, Amasya ve çevresinde çelik merdiven, spiral merdiven, yangın merdiveni, çatı merdiveni, gemici merdiveni, merdiven korkuluğu, engelli rampası ve bakım platformu imalatı.',
    cardSummary:
      'Sahaya özel çelik erişim merdivenleri, hat üstü geçişler, bakım platformları ve emniyet korkulukları.',
    image: '/images/celik-merdiven-platform/bakim-platformu.webp',
    imageAlt: 'Uçak bakımı için kullanılan merdivenli ve korkuluklu erişim platformu',
    imageNotice: 'Fotoğraflar farklı sahalardan seçilmiş uygulama örnekleridir. Mekanikya’nın tamamladığı projeleri göstermez.',
    galleryImages: [
      '/images/celik-merdiven-platform/sabit-celik-merdiven.webp',
      '/images/celik-merdiven-platform/hat-ustu-gecis.webp',
      '/images/celik-merdiven-platform/tekerlekli-bakim-merdiveni.webp',
      '/images/celik-merdiven-platform/sabit-dikey-merdiven.webp',
    ],
    paragraphs: [
      'Merzifon, Amasya ve çevresindeki fabrika, depo, atölye ve konutlarda güvenli erişim sağlamak için sahaya özel çelik merdiven, spiral merdiven, yangın merdiveni, çatı merdiveni, sahanlık ve makine bakım platformları imal ediyoruz. Basamak yüksekliği, eğim açısı, merdiven korkuluğu yüksekliği ve zemin ankrajlarını kullanım alanına göre projelendiriyoruz.',
      'Kaymaz baklavalı sac veya ızgara basamak seçenekleriyle, hem iç mekân hem de dış cephe koşullarına uygun dayanıklı yapılar ve sabit metal engelli rampası çözümleri üretiyoruz.',
      'Atölyemizde ön imalatını tamamladığımız merdiven, gemici merdiveni ve platformları sahada hızlı ve güvenli şekilde monte ederek kullanıma hazır teslim ediyoruz.',
    ],
    listTitle: 'Sunduğumuz Merdiven & Platform İşlerinden Bazıları',
    items: [
      'Kat arası, asma kat ve spiral merdiven imalatı',
      'Endüstriyel makine bakım ve çalışma platformları',
      'Konveyör ve üretim hattı üstü geçiş merdivenleri',
      'Sabit dikey gemici merdiveni ve emniyet kafesleri',
      'Sahanlıklı dış cephe ve yangın merdiveni uygulamaları',
      'Çatı merdiveni ve yüksek erişim sistemleri',
      'Merdiven korkuluğu, küpeşte ve korkuluklu yürüme yolları',
      'Sabit ve modüler metal engelli rampası imalatı',
      'Yükleme rampası ve araç yanaşma platformları',
      'Mevcut merdiven ve platformların korkuluk/basamak revizyonu',
    ],
    ctaTitle: 'Alanınıza uygun merdiven veya platform için teklif alın.',
    ctaText:
      'Çıkılacak yüksekliği, kullanım amacını ve montaj alanının fotoğrafını paylaşın. Ölçünüze uygun güvenli çelik merdiven veya platform çözümü sunalım.',
    ctaButton: "WhatsApp'tan Merdiven Teklifi Al",
    whatsappMessage:
      'Merhaba, Mekanikya internet sitenizdeki Çelik Merdiven & Platformlar hizmeti hakkında teklif almak istiyorum. Kullanım alanı: … / Yaklaşık yükseklik ve genişlik: … / Konum: …',
  },
  {
    slug: 'ozel-raf-ve-depo-sistemleri',
    href: '/hizmetler/ozel-raf-ve-depo-sistemleri',
    title: 'Raf & Depo Konstrüksiyonları',
    metaTitle: 'Amasya Depo Rafı ve Metal Raf İmalatı | Mekanikya',
    metaDescription:
      'Fabrika, atölye ve depolar için özel ölçülü metal raf, profil ve boru depolama rafı ve çelik depolama sistemleri.',
    cardSummary:
      'Ağır yük rafları, sac ve profil stoklama sistemleri, atölye ve depo içi özel metal raflar.',
    image: '/images/sac-stoklama-rafi.png',
    imageAlt: 'Mekanikya sac, profil ve ağır yük stoklama raf konstrüksiyonları',
    galleryImages: [
      '/images/profil-tasima-arabasi.png',
      '/images/e012/e012-istif.png',
      '/images/metal-tasima-kasasi.png',
      '/images/sac-levha-tasima-arabasi.png',
    ],
    paragraphs: [
      'Standart market raflarının taşımadığı ağır parçalar, uzun boru-profiller, sac plakalar ve kalıplar için işletmenizin ölçüsüne özel çelik raf ve stoklama sistemleri imal ediyoruz.',
      'Depo tavan yüksekliğinizi, forklift veya vinç erişim mesafelerinizi dikkate alarak maksimum alan verimliliği sağlayan konsol kollu, dikey veya çekmeceli raf çözümleri geliştiriyoruz.',
      'Hem yeni kurulan atölyeler hem de mevcut depoların düzenlenmesi için sağlam, modüler ve uzun ömürlü metal raf konstrüksiyonları teslim ediyoruz.',
    ],
    listTitle: 'Sunduğumuz Raf & Depo İşlerinden Bazıları',
    items: [
      'Boru, profil ve uzun malzeme için konsol kollu stoklama rafları',
      'Dikey ve yatay sac levha istifleme rafları',
      'Kalıp, aparat ve ağır makine parçası rafları',
      'Atölye içi takım, civata ve malzeme düzenleme stantları',
      'Asma kat (mezzanine) altı ve üstü metal raf sistemleri',
      'Mevcut depo alanına özel ölçülü çelik yük rafları',
      'Forklift çarpma koruyucu bariyer ve raf ayak koruma demirleri',
    ],
    ctaTitle: 'Deponuza özel raf çözümü için ölçü paylaşın.',
    ctaText:
      'Stoklayacağınız malzemenin türünü, ağırlığını ve depo alanınızın ölçülerini paylaşın. İşletmenize en uygun raf konstrüksiyonunu planlayalım.',
    ctaButton: "WhatsApp'tan Raf Teklifi Al",
    whatsappMessage:
      'Merhaba, Mekanikya internet sitenizdeki Raf & Depo Konstrüksiyonları hakkında teklif almak istiyorum. Depolanacak malzeme: … / Alan ölçüleri ve adet: … / Konum: …',
  },
  {
    slug: 'tesis-ici-tadilat-ve-sase',
    href: '/hizmetler/tesis-ici-tadilat-ve-sase',
    title: 'Tesis İçi Metal Tadilat',
    metaTitle: 'Merzifon Fabrika İçi Metal Tadilat ve Montaj | Mekanikya',
    metaDescription:
      'Merzifon OSB ve çevresindeki işletmeler için tesis içi metal tadilat, mekanik düzenleme, kaynak ve montaj ihtiyaçlarına özel teklifler.',
    cardSummary:
      'Atölye ve fabrika içi yapısal metal tadilatlar, emniyet bariyerleri, bölme ve güçlendirme uygulamaları.',
    image: '/images/e003/e003-hero.jpg',
    imageAlt: 'Mekanikya tesis içi yapısal metal tadilat uygulamaları',
    galleryImages: [
      '/images/fason-kaynak-isleri.png',
      '/images/e005/e005-hero.jpg',
      '/images/kaynak-masasi.png',
      '/images/rulolu-destek-sehpasi.png',
    ],
    paragraphs: [
      'Üretim tesislerinde ve atölyelerde hat değişiklikleri, alan düzenlemeleri veya yapısal yenilemeler sırasında ortaya çıkan tesis içi metal tadilat ihtiyaçlarını karşılıyoruz.',
      'Asma kat destekleri, tesis içi yaya-forklift ayırıcı bariyerler, geçiş düzenlemeleri ve çelik güçlendirme elemanlarını sahadan alınan ölçülere göre üretip monte ediyoruz.',
      'Üretim düzeninizi aksatmadan planlı zaman dilimlerinde kesim, kaynak ve saha montajı işlerini güvenle tamamlıyoruz.',
    ],
    listTitle: 'Sunduğumuz Tesis İçi Metal Tadilat İşlerinden Bazıları',
    items: [
      'Fabrika ve atölye içi yaya/forklift ayırıcı emniyet bariyerleri',
      'Asma kat, ara kat ve taşıyıcı çelik kolon-kiriş eklemeleri',
      'Tesis içi kapı, geçiş ve yükleme alanı metal tadilatları',
      'Mevcut çelik konstrüksiyonların takviye ve onarım işleri',
      'Saha içi kesim, kaynak, dübel/ankraj ve mekanik sabitleme uygulamaları',
    ],
    ctaTitle: 'Tesisinizdeki metal tadilat ihtiyacını görüşelim.',
    ctaText:
      'Yapılacak tadilatın amacını ve saha koşullarını paylaşın. Yerinde inceleme ile net imalat ve montaj planı oluşturalım.',
    ctaButton: "WhatsApp'tan Tadilat Teklifi Al",
    whatsappMessage:
      'Merhaba, Mekanikya internet sitenizdeki Tesis İçi Metal Tadilat hizmeti hakkında teklif almak istiyorum. İşin kapsamı: … / Tesis konumu: …',
  },
  {
    slug: 'makine-sase-ve-govdeleri',
    href: '/hizmetler/makine-sase-ve-govdeleri',
    title: 'Makine Şase ve Gövdeleri',
    metaTitle: 'Makine Şasesi ve Kaynaklı Gövde İmalatı – Merzifon | Mekanikya',
    metaDescription:
      'Makine üreticileri için kaynaklı çelik şase, profil gövde ve özel taşıyıcı konstrüksiyon imalat talepleriniz değerlendirilir.',
    cardSummary:
      'Titreşim ve yüke dayanıklı kaynaklı makine şaseleri, ekipman kaideleri ve taşıyıcı gövdeler.',
    image: '/images/fason-kaynak-isleri.png',
    imageAlt: 'Mekanikya ölçüye özel kaynaklı makine şasesi ve taşıyıcı gövde imalatı',
    galleryImages: [
      '/images/kaynak-masasi.png',
      '/images/e005/e005-hero.jpg',
      '/images/rulolu-destek-sehpasi.png',
      '/images/sac-levha-tasima-arabasi-cad.png',
    ],
    paragraphs: [
      'Özel makineler, üretim hatları ve yardımcı endüstriyel ekipmanlar için yüksek rijitliğe sahip kaynaklı makine şaseleri ve taşıyıcı gövdeler imal ediyoruz.',
      'Kompresör, pompa, fan, konveyör veya özel proses makinelerinin ağırlık, titreşim ve bağlantı ölçülerine göre teknik çizim üzerinden ya da sahadan alınan ölçülerle üretim yapıyoruz.',
      'Kaynak işçiliği, delik/ankraj eksenleri ve boya hazırlığı müşteri talebine göre kontrol edilerek teslime hazır hale getirilir.',
    ],
    listTitle: 'Siparişe Özel Makine Şasesi ve Gövde İmalatları',
    items: [
      'Özel makine ve otomasyon hatları için kaynaklı çelik şaseler',
      'Kompresör, pompa, fan ve jeneratör alt kaideleri',
      'Kutu profil, NPU/NPI ve kalın sac kombinasyonlu taşıyıcı gövdeler',
      'Motor bağlantı plakalı ve ayar kanallı ekipman sehpaları',
    ],
    ctaTitle: 'Makine şasesi veya kaide ihtiyacınız için teklif alın.',
    ctaText:
      'Teknik çiziminizi veya taşıyacağı ekipman ölçülerini paylaşın; projenize uygun şase imalat teklifini hazırlayalım.',
    ctaButton: "WhatsApp'tan Teklif Al",
    whatsappMessage:
      'Merhaba, Mekanikya internet sitenizdeki Makine Şase ve Gövdeleri hakkında teklif almak istiyorum. Ekipman türü: … / Yaklaşık ölçüler ve yük: … / Adet: …',
  },
  {
    slug: 'metal-paletler',
    href: '/hizmetler/metal-paletler',
    title: 'Metal Paletler',
    metaTitle: 'Metal Palet ve Çelik Palet İmalatı – Amasya | Mekanikya',
    metaDescription:
      'Fabrika ve depolar için özel ölçülü çelik palet, metal taşıma paleti ve istiflenebilir palet imalatı hakkında teklif alın.',
    cardSummary:
      'Çelik, galvanizli ve istiflenebilir metal paletler için ölçüye ve kapasiteye göre siparişe özel imalat.',
    image: '/images/e012/e012-urun.jpg',
    imageAlt: 'Mekanikya siparişe özel metal palet imalatı örnek görünüm',
    galleryImages: [
      '/images/e012/e012-istif.png',
      '/images/e012/e012-siyah-sac.jpg',
      '/images/metal-tasima-kasasi.png',
      '/images/fileli-palet-kasasi.jpg',
    ],
    paragraphs: [
      'Mekanikya Endüstriyel, fabrikaların, depoların ve üretim tesislerinin malzeme taşıma ve depolama ihtiyaçlarına yönelik metal palet çözümleri sunmaktadır.',
      'Çelik, boyalı veya istiflenebilir paletler için kullanım alanına, ölçülere, taşıma kapasitesine ve sipariş adedine göre projeye özel tasarım ve imalat teklifleri hazırlanır.',
      'Görseller örnek uygulama ve referans amaçlıdır; teknik çizim, mukavemet hesabı ve maliyet çalışması talebiniz sonrasında projenize özel olarak hazırlanır.',
    ],
    listTitle: 'Siparişe Özel Üretilen Başlıca Metal Palet Tipleri',
    items: [
      'Euro (1200×800 mm) ve özel ölçülü ağır hizmet tipi çelik paletler',
      'Forklift ve transpalet uyumlu kızaklı veya dört köşe ayaklı paletler',
      'Üst üste istiflenebilir dikmeli ve çerçeveli metal paletler',
      'Kapalı üst tablalı, ızgaralı veya kaymaz sac yüzeyli palet çözümleri',
      'Yüksek ısı, ağır yük veya dış saha koşullarına uygun endüstriyel paletler',
    ],
    ctaTitle: 'Ölçünüze ve yükünüze uygun metal palet teklifi alın.',
    ctaText:
      'İhtiyaç duyduğunuz palet ölçülerini, tahmini yük kapasitesini ve sipariş adedini paylaşın; projenize özel tasarım ve fiyat teklifini hazırlayalım.',
    ctaButton: "WhatsApp'tan Teklif Al",
    whatsappMessage:
      'Merhaba, Mekanikya internet sitenizdeki Metal Paletler hakkında teklif almak istiyorum. Ölçü: … / Taşıma kapasitesi: … / Adet: … / Teslim konumu: …',
  },
  {
    slug: 'metal-kasalar-ve-sepetler',
    href: '/hizmetler/metal-kasalar-ve-sepetler',
    title: 'Metal Kasalar ve Sepetler',
    metaTitle: 'Metal Kasa ve İstiflenebilir Sepet İmalatı – Amasya | Mekanikya',
    metaDescription:
      'Seri üretim, depolama ve malzeme taşıma ihtiyaçlarına yönelik metal kasa, tel sepet ve istiflenebilir çelik konteyner çözümleri.',
    cardSummary:
      'İstiflenebilir sac kasalar, tel örgülü sepetler, ön açılır kasalar ve parça taşıma çözümleri.',
    image: '/images/metal-tasima-kasasi.png',
    imageAlt: 'Mekanikya siparişe özel metal kasa ve sepet imalatı',
    galleryImages: [
      '/images/parca-yikama-sepeti.png',
      '/images/damperli-tasima-kasasi.png',
      '/images/fileli-palet-kasasi.jpg',
      '/images/e012/e012-urun.jpg',
    ],
    paragraphs: [
      'Üretim hatları arası parça taşıma, yarımamul stoklama ve hurda/talaş toplama süreçleri için işletmenizin ölçüsüne özel metal kasalar ve sepetler imal ediyoruz.',
      'Forklift çatal girişli, vinç kaldırma kulplu, ön kapaklı veya tel kafesli modeller talebiniz üzerine projenize uygun sac ve profil kesitleriyle tasarlanır.',
    ],
    listTitle: 'Siparişe Özel Metal Kasa ve Sepet Çeşitleri',
    items: [
      'İstiflenebilir ağır hizmet tipi sac taşıma kasaları',
      'Ön paneli açılabilir veya yarım kapaklı erişim kasaları',
      'Delikli sac veya tel kafesli parça yıkama ve süzme sepetleri',
      'Forklift devirmeli (damperli) hurda ve talaş kasaları',
      'Üretim hattı kenarı küçük parça ve yarı mamul kutuları',
    ],
    ctaTitle: 'İşinize özel kasa veya sepet için teklif alın.',
    ctaText:
      'Taşınacak parçayı, yaklaşık kasa ölçülerini ve adet bilgisini paylaşın; kullanım koşulunuza uygun imalat teklifini hazırlayalım.',
    ctaButton: "WhatsApp'tan Teklif Al",
    whatsappMessage:
      'Merhaba, Mekanikya internet sitenizdeki Metal Kasalar ve Sepetler hakkında teklif almak istiyorum. Kullanım amacı: … / Ölçüler: … / Adet: … / Konum: …',
  },
  {
    slug: 'tasima-arabalari',
    href: '/hizmetler/tasima-arabalari',
    title: 'Taşıma Arabaları',
    metaTitle: 'Endüstriyel Yük ve Malzeme Taşıma Arabaları | Mekanikya',
    metaDescription:
      'Fabrika, atölye ve depolar için özel ölçülü metal taşıma arabaları, platform arabaları ve endüstriyel malzeme taşıma ekipmanları.',
    cardSummary:
      'Atölye ve fabrika içi profil, sac levha, kalıp, takım ve malzeme taşıma arabaları.',
    image: '/images/profil-tasima-arabasi.png',
    imageAlt: 'Mekanikya siparişe özel endüstriyel taşıma arabaları',
    galleryImages: [
      '/images/sac-levha-tasima-arabasi.png',
      '/images/talas-hurda-arabasi.png',
      '/images/abkant-kalip-arabasi.png',
      '/images/tekstil-tasima-arabasi.png',
    ],
    paragraphs: [
      'Atölye ve üretim sahasında ağır malzemelerin, uzun profillerin, sac plakaların ve kalıpların güvenli biçimde taşınması için siparişe özel taşıma arabaları üretiyoruz.',
      'Taşınacak yükün ağırlığına ve zemin koşullarına göre tekerlek seçimi, fren sistemi ve gövde konstrüksiyonu teklif aşamasında belirlenir.',
    ],
    listTitle: 'Siparişe Özel Taşıma Arabası Grupları',
    items: [
      'Uzun boru ve profil taşıma arabaları',
      'Dikey A-tipi veya yatay sac levha taşıma arabaları',
      'Abkant kalıp ve ağır makine ekipmanı taşıma arabaları',
      'Sızdırmaz hazneli talaş ve hurda taşıma arabaları',
      'Çok raflı atölye servis ve montaj arabaları',
    ],
    ctaTitle: 'Taşıma ihtiyacınıza özel araba tasarımı için teklif alın.',
    ctaText:
      'Taşıyacağınız malzeme türünü, yük ağırlığını ve aradığınız ölçüleri paylaşın; atölyenize uygun çözümü tekliflendirelim.',
    ctaButton: "WhatsApp'tan Teklif Al",
    whatsappMessage:
      'Merhaba, Mekanikya internet sitenizdeki Taşıma Arabaları hakkında teklif almak istiyorum. Taşınacak malzeme: … / Yük ve ölçü: … / Adet: …',
  },
  {
    slug: 'calisma-tezgahlari',
    href: '/hizmetler/calisma-tezgahlari',
    title: 'Endüstriyel Çalışma Tezgâhları',
    metaTitle: 'Metal ve Paslanmaz Çalışma Tezgâhı İmalatı | Mekanikya',
    metaDescription:
      'Atölye ve üretim tesisleri için özel ölçülü metal çalışma tezgâhları, paslanmaz tezgâhlar ve endüstriyel çalışma istasyonları.',
    cardSummary:
      'Ağır hizmet tipi sabit ve tekerlekli çalışma tezgâhları, kaynak masaları ve montaj istasyonları.',
    image: '/images/calisma-tezgahi.png',
    imageAlt: 'Mekanikya siparişe özel endüstriyel çalışma tezgahları',
    galleryImages: [
      '/images/kaynak-masasi.png',
      '/images/rulolu-destek-sehpasi.png',
      '/images/d28-kilitleme-pimi.png',
      '/images/fason-kaynak-isleri.png',
    ],
    paragraphs: [
      'Montaj hatları, bakım atölyeleri ve imalat alanları için yüksek taşıma kapasiteli sabit veya tekerlekli çalışma tezgâhları ile kaynak masaları üretiyoruz.',
      'Tabla malzemesi (siyah sac, paslanmaz veya masif), çekmece/dolap düzeni, mengene ve elektrik panosu yerleri ihtiyacınıza göre projelendirilir.',
    ],
    listTitle: 'Siparişe Özel Çalışma Tezgâhı Seçenekleri',
    items: [
      'Ağır hizmet tipi kalın sac tablalı montaj ve bakım tezgâhları',
      'Kilitli çekmeceli, raflı ve arka panolu atölye masaları',
      'Frenli ağır sanayi tekerlekli mobil çalışma tezgâhları',
      'Delikli kaynak masaları ve fikstür çalışma istasyonları',
      'Hat yanı kalite kontrol ve paketleme tezgâhları',
    ],
    ctaTitle: 'Atölyenize özel çalışma tezgâhı için teklif alın.',
    ctaText:
      'İstediğiniz tezgâh ölçülerini, tabla tipini ve adet bilgisini paylaşın; ihtiyacınıza uygun teklifi hazırlayalım.',
    ctaButton: "WhatsApp'tan Teklif Al",
    whatsappMessage:
      'Merhaba, Mekanikya internet sitenizdeki Endüstriyel Çalışma Tezgâhları hakkında teklif almak istiyorum. Ölçü (En×Derinlik×Yükseklik): … / Sabit veya tekerlekli: … / Adet: …',
  },
  {
    slug: 'hayvancilik-ekipmanlari',
    href: '/hizmetler/hayvancilik-ekipmanlari',
    title: 'Ahır, Çiftlik ve Hayvan Barınak Sistemleri',
    metaTitle: 'Merzifon Ahır, Çiftlik ve Hayvan Barınak Sistemleri | Mekanikya',
    metaDescription: 'Merzifon ve Amasya çevresinde ölçüye özel ahır kapısı, padok, koyun yemliği, kuzu yemliği, büyükbaş suluğu, şamandıralı suluk, yem kilidi, buzağı kulübesi, tavuk kümesi ve hayvan yükleme rampası çözümleri.',
    cardSummary: 'Ahır kapıları, hayvan geçiş kapıları ve modüler padok bölmeleri için ölçüye özel metal ekipman çözümleri.',
    image: '/images/hayvancilik/he-01-tr/ahir-kapisi-uygulama-ornegi.png',
    imageAlt: 'Büyükbaş ahır girişinde yatay borulu metal kapı, örnek uygulama fotoğrafı',
    imageNotice: 'Örnek uygulama görselleri: farklı gerçek ürün ve uygulama örnekleridir; MEKANİKYA tarafından tamamlanmış imalat veya birebir HE-01-TR / HE-02-TR olarak sunulmaz.',
    galleryImages: [
      '/images/hayvancilik/he-01-tr/ahir-kapisi-urun-ornegi.png',
      '/images/hayvancilik/he-02-tr/padok-bolme-uygulama.webp',
      '/images/hayvancilik/he-02-tr/buyukbas-padok-uygulama.webp',
    ],
    paragraphs: [
      "Mekanikya olarak ahırlar, besi tesisleri ve hayvancılık işletmeleri için ihtiyaçlarınıza, bütçenize, hayvan türüne ve işletmenizin çalışma düzenine uygun metal ekipman çözümleri geliştiriyoruz.",
      "Ahır kapısı ve modüler padokların yanında küçükbaş ve büyükbaş işletmeler için koyun yemliği, kuzu yemliği, büyükbaş suluğu, şamandıralı suluk, yem kilidi, buzağı kulübesi, tavuk kümesi ve hayvan yükleme rampası taleplerini de ölçüye göre değerlendiriyoruz.",
      "Talebiniz doğrultusunda yerinde keşif ve ölçülendirme yaparak işletmenize uygun çözümü belirliyoruz. Projenin gereksinimlerine göre teknik hesaplamalar, üç boyutlu tasarımlar ve teknik çizimler hazırlıyor, imalat öncesinde uygulama detaylarını sizinle birlikte netleştiriyoruz.",
      "Hayvan refahını, çalışanların güvenliğini, kullanım kolaylığını ve bakım gereksinimlerini tasarım sürecinde dikkate alıyoruz. Malzeme seçimi, konstrüksiyon, bağlantılar ve yüzey korumasını saha koşullarına göre değerlendiriyoruz.",
      "Kalite anlayışımız yalnızca nihai ürünü değil, malzeme seçiminden imalata, kalite kontrolünden montaj ve teslimata kadar tüm süreçleri kapsamaktadır. Referans tasarımlar, imalat öncesinde işletmenizin özel gereksinimlerine göre teknik olarak doğrulanır.",
      "Merzifon merkezli olarak Amasya, Suluova, Havza, Gümüşhacıköy ve çevresinde hizmet veriyoruz.",
    ],
    listTitle: 'Sunduğumuz Hayvancılık Ekipmanı Çözümlerinden Bazıları',
    items: [
      'HE-01-TR — Ahır ve Hayvan Geçiş Kapısı',
      'HE-02-TR — Modüler Hayvan Padok ve Bölme Sistemi',
      'Koyun yemliği ve kuzu yemliği',
      'Büyükbaş suluğu ve şamandıralı suluk',
      'Yem kilidi sistemleri',
      'Buzağı kulübesi imalatı',
      'Metal iskeletli tavuk kümesi',
      'Hayvan yükleme rampası',
    ],
    ctaTitle: 'İşletmenize uygun çözümü birlikte belirleyelim.',
    ctaText: 'Hayvan türünü, geçiş ölçülerini ve varsa montaj alanının fotoğraflarını paylaşın.',
    ctaButton: 'Teklif Al',
    whatsappMessage: 'Merhaba, hayvancılık ekipmanları için teklif almak istiyorum. Ürün: … / Hayvan türü: … / Ölçü ve adet: … / Montaj konumu: …',
  },
];

export function getIndustrialServiceBySlug(slug: IndustrialServiceSlug): IndustrialServiceItem {
  const found = industrialServices.find((s) => s.slug === slug);
  if (!found) throw new Error(`Unknown industrial service slug: ${slug}`);
  return found;
}

export function getActiveIndustrialServices(): IndustrialServiceItem[] {
  return activeIndustrialServiceSlugs.map((slug) => getIndustrialServiceBySlug(slug));
}
