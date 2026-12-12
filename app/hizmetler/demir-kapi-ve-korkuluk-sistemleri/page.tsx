import type { Metadata } from 'next';
import { ArrowUpRight, FileText, MessageCircle } from 'lucide-react';
import { business } from '@/lib/catalog';
import { getIndustrialServiceBySlug } from '@/lib/industrial-services-data';
import { ServiceDetailHeader, ServiceDetailActions } from '@/components/industrial-service-detail';
import { designs, type DoorDesign } from './designs';
import styles from './catalog.module.css';

const service = getIndustrialServiceBySlug('demir-kapi-ve-korkuluk-sistemleri');
const baseUrl = business.siteUrl || 'https://mekanikya.com.tr';

export const metadata: Metadata = {
  title: { absolute: service.metaTitle },
  description: service.metaDescription,
  alternates: { canonical: baseUrl + service.href },
  openGraph: {
    title: service.metaTitle,
    description: service.metaDescription,
    url: baseUrl + service.href,
    images: [{ url: baseUrl + service.image, alt: service.imageAlt }],
    type: 'website',
  },
};

function DesignCatalog({ design }: { design: DoorDesign }) {
  const quote = 'Merhaba, Mekanikya ' + design.code + ' ' + design.name + ' örnek tasarımı için fiyat teklifi almak istiyorum.\nKonum (il/ilçe):\nNet geçiş genişliği:\nYükseklik:\nManuel / otomatik:\nRenk:\nVarsa uygulama alanı fotoğrafı:';
  const whatsapp = 'https://wa.me/' + business.whatsapp + '?text=' + encodeURIComponent(quote);
  return (
    <article className={styles.model} id={design.code.toLowerCase()} aria-labelledby={design.code + '-title'}>
      <header className={styles.modelHeader}>
        <p className="overline">{design.brand} · {design.code} · ÖRNEK TASARIM</p>
        <h2 id={design.code + '-title'}>{design.name}</h2>
        <p>Ölçüye özel tasarım, imalat ve yerinde montaj. Standart stok ürünü değildir.</p>
      </header>
      <div className={styles.visuals}>
        <figure className={styles.figure}>
          <img className={styles.application} src={design.assets + '/uygulama.webp'} alt={design.applicationAlt} loading="lazy" />
          <figcaption>Gerçek uygulama referans fotoğrafı · {design.code} modelinin tamamlanmış müşteri projesi olarak sunulmamaktadır.</figcaption>
        </figure>
        <figure className={styles.figure}>
          <img className={styles.cad} src={design.assets + '/cad-detay.webp'} alt={design.cadAlt} loading="lazy" />
          <figcaption>MEKANİKYA 3B CAD tasarımı · Numaralandırılmış kanat ve bağlantı detayları</figcaption>
        </figure>
      </div>
      <div className={styles.specGrid}>
        <section aria-label="Örnek tasarım ölçüleri">
          <h3>Teknik özellikler</h3>
          <dl className={styles.dimensions}>
            {design.dimensions.map(d => <div key={d.label}><dt>{d.label}</dt><dd>{d.value}</dd></div>)}
          </dl>
          <ul className={styles.features}>{design.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        </section>
        <figure className={styles.figure}>
          <img className={styles.assembly} src={design.assets + '/cad-montaj.webp'} alt={design.cadAlt + ' Kapalı konum ve tam ray hattı, parça 02 ve 04.'} loading="lazy" />
          <figcaption>Montaj görünümü · Kapalı konum ve tam ray hattı</figcaption>
        </figure>
      </div>
      <section className={styles.parts} aria-labelledby={design.code + '-parts'}>
        <h3 id={design.code + '-parts'}>Numaralandırılmış parça listesi</h3>
        <p>Numaralar CAD montaj görsellerindeki işaretlere karşılık gelir. Hazır bileşenler ve özel imalat parçaları birlikte gösterilmiştir.</p>
        <table className={styles.table}>
          <thead><tr><th scope="col">No</th><th scope="col">Parça / teknik detay</th><th scope="col">Adet</th></tr></thead>
          <tbody>{design.parts.map((part, index) => (
            <tr key={part.number}>
              <th scope="row"><span>{part.number}</span><span aria-hidden="true" className={styles.partThumb} style={{ backgroundImage: 'url(' + design.assets + '/parcalar.webp)', backgroundPosition: 'center ' + (index / Math.max(1, design.parts.length - 1) * 100) + '%' }} /></th>
              <td><strong>{part.name}</strong><span className={styles.partDetail}>{part.detail}</span></td>
              <td>{part.quantity}</td>
            </tr>
          ))}</tbody>
        </table>
      </section>
      <p className={styles.note}><strong>Uygulama notu:</strong> {design.note}</p>
      <div className={styles.actions}>
        <a className="cta" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Fiyat Teklifi Al</a>
        <a className="cta-ghost" href={design.assets + '/' + design.catalog} target="_blank" rel="noopener noreferrer"><FileText size={18} /> Teknik Kataloğu İncele <ArrowUpRight size={16} /></a>
      </div>
    </article>
  );
}

export default function DoorRailingPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': baseUrl + service.href + '#service',
    name: service.title,
    description: service.metaDescription,
    url: baseUrl + service.href,
    image: baseUrl + service.image,
    serviceType: service.title + ' tasarımı, imalatı ve montajı',
    provider: { '@type': 'LocalBusiness', '@id': baseUrl + '/#organization', name: business.name, url: baseUrl, telephone: business.phone },
    areaServed: [{ '@type': 'City', name: 'Merzifon' }, { '@type': 'AdministrativeArea', name: 'Amasya' }],
  };
  return (
    <main id="main" className="wrap service-detail-wrap service-detail-layout">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ServiceDetailHeader title={service.title} />
      <div className="service-detail-copy">
        {service.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
      <section className={styles.scope} aria-labelledby="application-options">
        <h2 id="application-options">Kapı ve korkuluk uygulama seçenekleri</h2>
        <ul>{service.items.map(item => <li key={item}>{item}</li>)}</ul>
      </section>
      <section className={styles.catalog} aria-labelledby="design-catalog">
        <h2 id="design-catalog">Tasarım kataloğu</h2>
        <p>İhtiyacınıza göre uyarlanabilecek Mekanikya tasarım modelleri ve teknik katalogları.</p>
        {designs.map(design => <DesignCatalog key={design.code} design={design} />)}
      </section>
      <section className={styles.finalQuote}>
        <h2>{service.ctaTitle}</h2><p>{service.ctaText}</p>
        <ServiceDetailActions service={service} />
      </section>
    </main>
  );
}
