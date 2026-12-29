import type { Metadata } from 'next';
import { ArrowUpRight, FileText } from 'lucide-react';
import { getIndustrialServiceBySlug } from '@/lib/industrial-services-data';
import { business } from '@/lib/catalog';
import { ServiceDetailHeader, ServiceDetailActions } from '@/components/industrial-service-detail';
import ServiceSolutions from '@/components/service-solutions';
import { livestockProducts } from './products';
import styles from '../demir-kapi-ve-korkuluk-sistemleri/catalog.module.css';

const service = getIndustrialServiceBySlug('hayvancilik-ekipmanlari');
const baseUrl = business.siteUrl || 'https://mekanikya.com.tr';
const canonicalUrl = baseUrl + service.href;

export const metadata: Metadata = {
  title: { absolute: service.metaTitle },
  description: service.metaDescription,
  alternates: { canonical: canonicalUrl },
  openGraph: {
    title: service.metaTitle,
    description: service.metaDescription,
    url: canonicalUrl,
    siteName: business.name,
    locale: 'tr_TR',
    images: [{ url: baseUrl + service.image, alt: service.imageAlt }],
    type: 'website',
  },
};

const applicationPhotos = [service.image, ...(service.galleryImages ?? [])]
  .filter((src, index, all) => Boolean(src) && all.indexOf(src) === index);

const catalogProducts = livestockProducts.filter(product => Boolean(product.catalog));

export default function LivestockEquipmentPage() {
  return (
    <main id="main" className="wrap service-detail-wrap service-detail-layout livestock-service">
      <style>{`
        .livestock-service .he-product {border-top:1px solid #dce5ec;padding-block:18px;}
        .livestock-service .he-product summary {cursor:pointer;font-weight:600;color:#214e73;overflow-wrap:anywhere;}
        .livestock-service .he-specs {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px;margin:16px 0;}
        .livestock-service .he-specs div {display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:12px;padding:10px 0;border-bottom:1px solid #dce5ec;}
        .livestock-service .he-specs dt,.livestock-service .he-specs dd {overflow-wrap:anywhere;}
        .livestock-service .he-specs dd {margin:0;font-weight:600;}
        .livestock-service .he-actions {display:flex;flex-wrap:wrap;gap:12px;margin-top:20px;}
        @media(max-width:640px){
          .livestock-service .he-specs {grid-template-columns:minmax(0,1fr);}
          .livestock-service .he-actions a {width:100%;white-space:normal;text-align:center;justify-content:center;}
        }
      `}</style>
      <ServiceDetailHeader title={service.title} />
      <div className="service-detail-copy">
        {service.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
      <div className={`service-detail-gallery ${applicationPhotos.length === 5 ? styles.galleryFive : styles.gallery}`} aria-label="Hayvancılık ekipmanları örnek uygulama görselleri">
        {applicationPhotos.map((src, index) => (
          <figure className={styles.photoFigure} key={src}>
            <div className="service-detail-photo">
              <img src={src} alt={src.includes('/he-01-tr/') ? 'HE-01-TR (Ahır ve hayvan geçiş kapısı)' : src.includes('/he-02-tr/') ? 'HE-02-TR (Modüler Hayvan Padok ve Bölme Sistemi)' : 'Hayvancılık ekipmanı örnek uygulama fotoğrafı ' + (index + 1)} loading={index === 0 ? 'eager' : 'lazy'} />
            </div>
            <figcaption className={styles.photoCaption}>{src.includes('/he-01-tr/') ? 'HE-01-TR (Ahır ve hayvan geçiş kapısı)' : src.includes('/he-02-tr/') ? 'HE-02-TR (Modüler Hayvan Padok ve Bölme Sistemi)' : 'Örnek uygulama'}</figcaption>
          </figure>
        ))}
      </div>
      {service.imageNotice && <p className="service-detail-notice">{service.imageNotice}</p>}
      <ServiceSolutions
        title={service.listTitle}
        items={[
          ...livestockProducts.map(product => product.code + ' (' + product.title + ')'),
          ...service.items.filter(item => !item.startsWith('HE-')),
        ]}
      />
      <ServiceDetailActions service={service} />
      <section className={styles.documents} aria-labelledby="technical-documents">
        <h2 id="technical-documents">Teknik kataloglar ({catalogProducts.length})</h2>
        <div className={styles.documentGrid}>
          {catalogProducts.map(product => (
            <a className={styles.documentCard} key={product.code}
              id={'katalog-' + product.code.toLowerCase()}
              href={product.catalog} target="_blank" rel="noopener noreferrer"
              aria-label={product.code + ' ' + product.title + ' (PDF, yeni sekme)'}>
              <span className={styles.documentIcon} aria-hidden="true">
                <FileText size={68} strokeWidth={1.25} />
                <span className={styles.pdfBadge}>PDF</span>
              </span>
              <strong>{product.code}</strong>
              <span className={styles.documentName}>{product.title}</span>
              <span className={styles.draft}>Taslak · İmalat ve hayvan kullanımı için onaylı değildir</span>
              <span className={styles.documentLink}>Teknik Kataloğu İncele <ArrowUpRight size={15} /></span>
            </a>
          ))}
        </div>
      </section>
      <section aria-labelledby="livestock-products" style={{ marginTop: 32 }}>
        <h2 id="livestock-products" style={{ fontSize: 24, marginBottom: 16 }}>Ürün detayları ve referans teknik özellikler</h2>
        {livestockProducts.map(product => (
          <article key={product.code} id={product.id}>
            <details className="he-product">
              <summary>{product.code} — {product.title} ({product.revision})</summary>
              <p>{product.description}</p>
              <h3>Referans teknik özellikler</h3>
              <dl className="he-specs">
                {product.specs.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
              <p className="service-detail-notice">{product.specNotice}</p>
              <h3>Kullanım alanları</h3>
              <ul>{product.uses.map(item => <li key={item}>{item}</li>)}</ul>
              <h3>Montaj ve müşteriye özel seçenekler</h3>
              <ul>{product.options.map(item => <li key={item}>{item}</li>)}</ul>
              <div className="he-actions">
                {product.catalog && <a className="cta-ghost" href={product.catalog} target="_blank" rel="noopener noreferrer">{product.code} Ürün Kataloğunu İncele (PDF)</a>}
                <a className="cta" href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(product.whatsappMessage)}`} target="_blank" rel="noopener noreferrer">WhatsApp'tan Teklif Al</a>
              </div>
            </details>
            <p className="service-detail-notice">{product.safetyNotice}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
