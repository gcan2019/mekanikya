export type VerifiedProductImage = {
  src: string;
  alt: string;
};

// Mekanikya ürün görsel referansları
export const verifiedProductImages: Record<string, VerifiedProductImage> = {
  // Atölye & Tezgah
  'kaynak-masasi': {
    src: '/images/kaynak-masasi/1-d16-kaynak-masasi.webp',
    alt: 'Mekanikya modüler D16 kaynak ve fikstür masası (2 cüruf tepsisi, alt raf, yan takım panosu ve seviye ayarlı tekerlekli)',
  },
  'delikli-kaynak-pleyti': {
    src: '/images/delikli-kaynak-pleyti/1-lazer-kesim-buyuk-pleyt-forklift.jpg',
    alt: 'Ham siyah sac lazer kesim 2D delikli çelik kaynak pleyti (örnek referans görseli)',
  },
  'calisma-tezgahi': {
    src: '/images/e013/e013-urun.jpg',
    alt: 'Mekanikya E013 Paslanmaz çelik endüstriyel çalışma tezgâhı',
  },
  'tekerlekli-calisma-tezgahi': {
    src: '/images/e013/e013-tekerlekli-3684.jpg',
    alt: 'Mekanikya E013-T Frenli sanayi tekerlekli, arka yükseltili ve çekmeceli paslanmaz çelik çalışma tezgâhı',
  },
  'endustriyel-servis-arabasi': {
    src: '/images/e011/e011-urun.jpg',
    alt: 'Mekanikya E011 Üç raflı frenli tekerlekli modüler endüstriyel servis arabası',
  },
  'istiflenebilir-metal-tasima-kasasi': {
    src: '/images/e012/e012-urun.jpg',
    alt: 'Mekanikya E012 İstiflenebilir endüstriyel metal taşıma kasası',
  },
  'hidrolik-atolye-presi': {
    src: '/images/hidrolik-atolye-presi.png',
    alt: 'Mekanikya ağır hizmet hidrolik atölye presi',
  },
  'motosiklet-lifti': {
    src: '/images/motosiklet-lifti.png',
    alt: 'Mekanikya hidrolik motosiklet ve ATV bakım lifti',
  },
  'rulolu-destek-sehpasi': {
    src: '/images/rulolu-destek-sehpasi.png',
    alt: 'Mekanikya rulolu malzeme ve profil destek sehpası',
  },
  'abkant-kalip-arabasi': {
    src: '/images/abkant-kalip-arabasi.png',
    alt: 'Mekanikya abkant büküm kalıp taşıma ve saklama arabası',
  },
  'parca-yikama-sepeti': {
    src: '/images/parca-yikama-sepeti.png',
    alt: 'Mekanikya paslanmaz parça yıkama ve daldırma sepeti',
  },
  'sac-stoklama-rafi': {
    src: '/images/sac-stoklama-rafi.png',
    alt: 'Mekanikya kollu ve çekmeceli sac depolama rafı',
  },

  // Tarım & Bahçe
  'fidan-burgusu': {
    src: '/images/fidan-burgusu.png',
    alt: 'Mekanikya traktör arkası hidrolik fidan dikim çukuru burgusu',
  },
  'dal-ogutme-makinesi': {
    src: '/images/dal-ogutme-makinesi.png',
    alt: 'Mekanikya ağır hizmet dal öğütme ve budama artığı parçalama makinesi',
  },
  'damperli-tasima-kasasi': {
    src: '/images/damperli-tasima-kasasi.png',
    alt: 'Mekanikya traktör arkası mekanik damperli taşıma kasası',
  },
  'microtrac-mini-bahce-traktoru': {
    src: '/images/microtrac.jpg',
    alt: 'Mekanikya MicroTrac mini bahçe ve sera traktörü prototip çalışması',
  },

  // Fason & Mühendislik
  'fason-talasli-imalat': {
    src: '/images/fason-talasli-imalat.png',
    alt: 'Mekanikya CNC torna ve freze fason talaşlı imalat parçaları',
  },
  'ozel-mil-ve-saftlar': {
    src: '/images/ozel-mil-ve-saftlar.png',
    alt: 'Mekanikya hassas CNC torna transmisyon milleri ve kademeli şaft imalatı',
  },
  'bronz-ve-celik-burclar': {
    src: '/images/bronz-ve-celik-burclar.png',
    alt: 'Mekanikya fosfor bronz ve çelik burç, flanş ve rulman yatakları',
  },
  'sanayi-bicaklari': {
    src: '/images/sanayi-bicaklari.png',
    alt: 'Mekanikya özel sanayi, gıda doğrama ve kesim bıçakları imalatı ve bileme',
  },
  'fason-kaynak-isleri': {
    src: '/images/fason-kaynak-isleri.png',
    alt: 'Mekanikya fason gazaltı ve TIG kaynaklı şasi konstrüksiyon imalatı',
  },

  // Fabrika İçi Taşıma
  'talas-hurda-arabasi': {
    src: '/images/talas-hurda-arabasi.png',
    alt: 'Mekanikya sıvı tahliyeli devirmeli talaş ve hurda arabası',
  },
  'sac-levha-tasima-arabasi': {
    src: '/images/sac-levha-tasima-arabasi.png',
    alt: 'Mekanikya A-tipi çok bölmeli sac ve levha taşıma arabası',
  },
  'metal-tasima-kasasi': {
    src: '/images/metal-tasima-kasasi.png',
    alt: 'Mekanikya forklift uyumlu istiflenebilir metal kasa',
  },
  'profil-tasima-arabasi': {
    src: '/images/profil-tasima-arabasi.png',
    alt: 'Mekanikya modüler profil ve boru taşıma arabası',
  },
  'forklift-catal-uzatma': {
    src: '/images/forklift-catal-uzatma.png',
    alt: 'Mekanikya ağır hizmet çelik forklift çatal uzatma kılıfı',
  },
  'tup-tasima-kafesi': {
    src: '/images/tup-tasima-kafesi.png',
    alt: 'Mekanikya İSG uyumlu sanayi tüp taşıma ve depolama kafesi',
  },
  'tekstil-tasima-arabasi': {
    src: '/images/tekstil-tasima-arabasi.png',
    alt: 'Mekanikya tel kafesli tekstil ve kumaş taşıma arabası',
  },

  // Yeni Doğrulanmış Hedef Ürün ve Makineler (Google Shopping & Sanayi Piyasası)
  'cnc-torna-yumusak-ayak': {
    src: '/images/cnc-torna-yumusak-ayak.png',
    alt: 'Mekanikya 8 inç CNC torna yumuşak ayak takımı 3lü set (Kitagawa B-208 uyumlu 1.5mm x 60°)',
  },
  'sim-racing-pedal-plakasi': {
    src: '/images/sim-racing-pedal-plakasi.png',
    alt: 'Mekanikya CNC alüminyum sim-racing evrensel pedal ve el freni montaj adaptör plakası',
  },
  'motosiklet-paddock-bobini': {
    src: '/images/motosiklet-paddock-bobini.png',
    alt: 'Mekanikya CNC alüminyum ve Kestamid motosiklet arka paddock sehpa kaldırma takozu M8 M6',
  },
  'd28-kilitleme-pimi': {
    src: '/images/d28-kilitleme-pimi.png',
    alt: 'Mekanikya D28 modüler kaynak masası bilyeli hızlı kilitleme pimi',
  },
  'd28-kaynak-iskencesi': {
    src: '/images/fason-kaynak-isleri.png',
    alt: 'Mekanikya D28 delikli kaynak masası T-bar vidalı sıkma işkencesi',
  },
  'd28-v-blok-kaynak-yatagi': {
    src: '/images/kaynak-masasi.png',
    alt: 'Mekanikya D28 & D16 V-blok boru ve profil kaynak prizması',
  },
  'boru-kurt-agzi-aparati': {
    src: '/images/motorlu-boru-dondurme-sehpasi.png',
    alt: 'Mekanikya matkap uyumlu boru kurtağzı açma aparatı bihol testereli',
  },
  'manuel-boru-bukme': {
    src: '/images/fason-kaynak-isleri.png',
    alt: 'Mekanikya 3 valsli manuel profil ve boru bükme makinesi',
  },
  'devirmeli-talas-arabasi-forklift': {
    src: '/images/talas-hurda-arabasi.png',
    alt: 'Mekanikya sıvı tahliyeli ve forklift cepli devirmeli talaş arabası',
  },
  'bant-zimpara-makinesi': {
    src: '/images/calisma-tezgahi.png',
    alt: 'Mekanikya 50x2000 mm tezgah tipi metal bant zımpara ve çapak alma makinesi',
  },
  'cnc-taret-reduksiyon-kovani': {
    src: '/images/ozel-mil-ve-saftlar.png',
    alt: 'Mekanikya CNC torna taret redüksiyon kovanı ve mors konik adaptörü',
  },
  'konik-kilit-saft-kilitleme': {
    src: '/images/bronz-ve-celik-burclar.png',
    alt: 'Mekanikya kamasız şaft kilitleme konik bilezik elemanları',
  },
  'bk-bf-vidali-mil-yataklari': {
    src: '/images/ozel-mil-ve-saftlar.png',
    alt: 'Mekanikya BK12 BF12 vidalı mil sabit ve serbest uç yatakları takımı',
  },
  'cektirmeli-tespit-pimi-din7979': {
    src: '/images/ozel-mil-ve-saftlar.png',
    alt: 'Mekanikya DIN 7979 içten dişli hava kanallı çektirmeli tespit pimleri',
  },
  'forklift-varil-tasima-atasmani': {
    src: '/images/metal-tasima-kasasi.png',
    alt: 'Mekanikya forklift otomatik mekanik varil taşıma ataşmanı',
  },
  'forklift-vinc-bomu-atasmani': {
    src: '/images/forklift-catal-uzatma.png',
    alt: 'Mekanikya forklift teleskopik vinç bomu kolu ataşmanı',
  },
  'hidrolik-pres-rulman-cektirme-seti': {
    src: '/images/hidrolik-atolye-presi.png',
    alt: 'Mekanikya hidrolik pres kademeli burç ve rulman çektirme takımı',
  },
  'hidrolik-pres-mil-dogrultma-v-blok': {
    src: '/images/hidrolik-atolye-presi.png',
    alt: 'Mekanikya hidrolik pres mil doğrultma V-blok ve baskı ucu takımı',
  },
};

export function hasVerifiedProductImage(id: string) {
  return Boolean(verifiedProductImages[id]);
}

export type VerifiedGalleryItem = {
  src: string;
  alt: string;
  label: string;
  caption: string;
};

// Ürün detay sayfasında çoklu görsel galerisi olan ürünler için örnek referans setleri
export const verifiedProductGalleries: Record<string, VerifiedGalleryItem[]> = {
  'kaynak-masasi': [
    {
      src: '/images/kaynak-masasi/1-d16-kaynak-masasi.webp',
      alt: '12 mm S355JR çelik üst tabla, 2 cüruf tepsisi, tam boy alt raf, yan takım panosu ve seviye ayarlı tekerlekli modüler D16 kaynak ve fikstür masası',
      label: '1. D16 Kaynak Masası',
      caption: 'Mekanikya örnek ürün düzeni: 2 cüruf tepsisi, tam boy alt raf, yan takım panosu ve 4 seviye ayarlı tekerlekli D16 kaynak ve fikstür masası.',
    },
    {
      src: '/images/kaynak-masasi/2-yan-takim-panolu-duzen.webp',
      alt: 'Yan takım asma panosu, el aleti askıları ve üst tabla dayama pimleri bulunan delikli kaynak masası örnek düzeni',
      label: '2. Yan Takım Panolu Düzen',
      caption: 'Örnek atölye düzeni (referans): Yan takım/aparat asma panosu, el aleti askıları ve fikstür pimleri uygulaması.',
    },
    {
      src: '/images/kaynak-masasi/3-iskence-ve-kaynak-uygulamasi.webp',
      alt: 'Delikli kaynak masası üzerinde geçmeli hızlı sıkma işkenceleriyle parça sabitleme ve kaynak uygulaması örneği',
      label: '3. İşkence & Kaynak Uygulaması',
      caption: 'Örnek uygulama görünümü (referans): Delikli tabla üzerinde geçmeli hızlı sıkma işkenceleriyle sabitleme ve kaynak çalışması.',
    },
  ],
  'delikli-kaynak-pleyti': [
    {
      src: '/images/delikli-kaynak-pleyti/1-lazer-kesim-buyuk-pleyt-forklift.jpg',
      alt: 'Ham siyah sac lazer kesim 2D delikli büyük kaynak pleyti ve forklift sevkiyatı',
      label: '1. Ham Siyah Sac Pleyt',
      caption: 'Örnek referans görünümü: Lazer kesim büyük boy ham siyah sac 2D delikli pleyt, koruyucu yağlı ve ahşap kızaklı sevk hali.',
    },
    {
      src: '/images/delikli-kaynak-pleyti/2-atolyede-d28-2d-duz-pleyt.jpg',
      alt: 'Atölyede S355 D28 2D düz delikli çelik kaynak pleyti',
      label: '2. D28 Düz Tabla',
      caption: 'Örnek referans görünümü: Ayaksız ve eteksiz düz 2D delikli çalışma pleyti (talebe göre çizgisiz düz yüzey).',
    },
    {
      src: '/images/delikli-kaynak-pleyti/3-ham-siyah-sac-d28-pleyt.jpg',
      alt: 'Ham sıcak haddelenmiş siyah sac D28 delikli kaynak pleyti yüzeyi',
      label: '3. Ham S355 Yüzey',
      caption: 'Örnek referans görünümü: Boyasız, doğal hadde yüzeyli ham siyah sac D28 delikli pleyt.',
    },
    {
      src: '/images/delikli-kaynak-pleyti/4-kalin-masif-celik-pleyt-kenar-havsa.jpg',
      alt: 'Kalın masif çelik delikli pleyt kenar kalınlığı ve havşalı delik ağzı detayı',
      label: '4. Kalınlık & Havşa',
      caption: 'Örnek referans görünümü: 25–30 mm masif et kalınlığı, düz kenar kesimi ve delik ağzı havşa detayı.',
    },
    {
      src: '/images/delikli-kaynak-pleyti/5-25mm-masif-d28-2d-pleyt-ornek.png',
      alt: '25 mm masif D28 2D düz kaynak pleyti örnek oran görünümü',
      label: '5. Masif 2D Oran',
      caption: 'Örnek referans görünümü: Kalın kesitli (25–30 mm sınıfı) masif 2D düz plakanın D28 delik oranını gösterir örnek.',
    },
  ],
};

