import type { Metadata } from 'next';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { business } from '@/lib/catalog';
import { getIndustrialServiceBySlug } from '@/lib/industrial-services-data';
import styles from './gallery.module.css';

const service = getIndustrialServiceBySlug('kamelya-ve-metal-bahce-mobilyalari');
export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: business.siteUrl + service.href },
};

const examples = [
  {
    title: 'Çelik konstrüksiyon kamelya', photo: 'kamelya-ornek.webp', drawing: 'kamelya-cad.svg',
    alt: 'Big Spring State Park’ta dikmeler üzerinde beşik çatılı piknik alanı',
    photographer: 'Leaflet', file: 'Big_Spring_State_Park_Picnic_Table_2009.jpg', version: '3.0',
    model: 'kernelCAD · Family Plaza Shade Pavilion', source: 'https://kernelcad.com/catalog/amusement-park/family-plaza-shade-pavilion/',
    detail: 'Fotoğrafta sert çatı kaplaması, 3B referansta kumaş örtü görülüyor. Çatı ve dikme bağlantıları uygulama yerine göre belirlenir.',
  },
  {
    title: 'Metal ayaklı ahşap piknik masası', photo: 'masa-javajoe6.webp', drawing: 'masa-3b.webp',
    alt: 'Metal taşıyıcı üzerine monte edilmiş ahşap tabla ve iki uzun oturak',
    photographer: 'javajoe6', file: 'FLT_CT08_6.9_mi_-_Picnic_table_-_panoramio.jpg', version: '3.0',
    model: 'Innerscene · FIELD 180', source: 'https://www.innerscene.com/tools/library/3d-parts/field-180-cedar-picnic-table-e8b229a7',
    detail: 'İki örnekte de ahşap tabla ve karşılıklı oturaklar var. FIELD 180 görselleştirmesi, A biçimli metal ayağı gösteriyor.',
  },
  {
    title: 'Metal ayaklı ahşap oturma bankı', photo: 'bank-ornek.webp', drawing: 'bank-cad.svg',
    alt: 'Chatham’da metal yan ayaklı, ahşap latalı ve sırtlıklı park bankı',
    photographer: 'OathOn', file: 'Weathered_wooden_bench_with_black_metal_frame_and_cylindrical_litter_bin_at_Riverside_Gardens,_Chatham,_Kent,_England_-_4_October_2025.jpg', version: '4.0',
    model: 'Innerscene · Street Bench', source: 'https://www.innerscene.com/tools/library/3d-parts/street-bench-41df3c71',
    detail: 'Her iki örnekte de yatay ahşap latalar metal taşıyıcıya oturuyor. Kolçak ve ayakların biçimi iki tasarımda farklı.',
  },
];

export default function GardenFurniturePage() {
  return (
    <main id="main">
      <section className="page-banner"><div className="wrap service-detail-layout">
        <a href="/hizmetler" className={styles.back}><ArrowLeft size={16} /> Hizmetlerimiz</a>
        <h1>{service.title}</h1>
        <p>{service.paragraphs[0]}</p>
      </div></section>
      <div className={`wrap service-detail-layout ${styles.content}`}>
        <ul className={styles.options}>{service.items.map(item => <li key={item}>{item}</li>)}</ul>
        <p>{service.paragraphs[1]}</p><p>{service.paragraphs[2]}</p>
        <a className="cta" href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(service.whatsappMessage)}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} />{service.ctaButton}</a>
        <section className={styles.gallery}>
          <h2>Uygulama örnekleri ve 3B tasarım referansları</h2>
          <p>Görseller, farklı ürün ve uygulama seçeneklerini göstermek amacıyla seçilmiş referans fotoğraflarıdır. Mekanikya'nın tamamlanmış müşteri projelerini temsil etmez.</p>
          <p>Her fotoğrafın yanında aynı ürün tipinden farklı bir tasarımın 3B görünüşü yer alır.</p>
          {examples.map(item => (
            <article key={item.file}>
              <h3>{item.title}</h3>
              <div className={styles.pair}>
                <figure><img src={`/images/kamelya-bahce/${item.photo}`} alt={item.alt} loading="lazy" />
                  <figcaption><strong>Örnek uygulama fotoğrafı</strong><br />
                    <a href={`https://commons.wikimedia.org/wiki/File:${item.file}`}>{item.photographer}</a> · <a href={`https://creativecommons.org/licenses/by-sa/${item.version}/`}>CC BY-SA {item.version}</a> · WebP uyarlaması
                  </figcaption>
                </figure>
                <figure><img src={`/images/kamelya-bahce/${item.drawing}`} alt={`${item.title} için üç boyutlu tasarım referansı`} loading="lazy" />
                  <figcaption><strong>Teknik tasarım referansı · 3B görünüş</strong><br />
                    <a href={item.source}>{item.model}</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>
                  </figcaption>
                </figure>
              </div>
              <p>{item.detail}</p>
              {item.drawing === 'kamelya-cad.svg' && <p>Kar ve rüzgâr yükleri, ankraj ve taşıyıcı sistem dayanımı her sipariş için ayrıca doğrulanmalıdır.</p>}
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}

