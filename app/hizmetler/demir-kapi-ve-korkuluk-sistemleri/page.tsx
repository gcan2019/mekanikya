import type { Metadata } from 'next';
import { ArrowUpRight, FileText } from 'lucide-react';
import { business } from '@/lib/catalog';
import { getIndustrialServiceBySlug } from '@/lib/industrial-services-data';
import { ServiceDetailHeader, ServiceDetailActions } from '@/components/industrial-service-detail';
import ServiceSolutions from '@/components/service-solutions';
import { applicationPhotos, technicalDocuments } from './gallery-data';
import styles from './catalog.module.css';

const service = getIndustrialServiceBySlug('demir-kapi-ve-korkuluk-sistemleri');
const baseUrl = business.siteUrl || 'https://mekanikya.com.tr';
const canonicalUrl = baseUrl + service.href;

export const metadata: Metadata = {
  title: { absolute: service.metaTitle },
  description: service.metaDescription,
  alternates: { canonical: canonicalUrl },
  robots: { index: true, follow: true },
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

export default function DoorRailingPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': baseUrl + '/#organization',
        name: business.name,
        url: baseUrl,
        telephone: business.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: business.address,
          addressLocality: 'Merzifon',
          addressRegion: 'Amasya',
          postalCode: '05300',
          addressCountry: 'TR',
        },
        areaServed: ['Merzifon', 'Amasya', 'Suluova', 'Havza', 'Gümüşhacıköy'],
      },
      {
        '@type': 'Service',
        '@id': canonicalUrl + '#service',
        name: service.title,
        description: service.metaDescription,
        url: canonicalUrl,
        image: baseUrl + service.image,
        serviceType: service.title + ' tasarımı, imalatı ve montajı',
        provider: { '@id': baseUrl + '/#organization' },
        areaServed: [
          { '@type': 'City', name: 'Merzifon' },
          { '@type': 'AdministrativeArea', name: 'Amasya' },
          { '@type': 'City', name: 'Suluova' },
          { '@type': 'City', name: 'Havza' },
          { '@type': 'City', name: 'Gümüşhacıköy' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: service.title,
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Demir Bahçe Kapıları, Sürgülü, Çift Kanatlı ve Otomatik Kapılar',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Apartman Giriş, Ferforje, Lazer Kesim, Fabrika, Depo ve Güvenlik Kapıları',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Balkon, Pencere, Duvar Üstü, Ferforje, Lazer Kesim, Krom ve Merdiven Korkulukları / Küpeşte Sistemleri',
              },
            },
          ],
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: baseUrl },
          { '@type': 'ListItem', position: 2, name: 'Hizmetlerimiz', item: baseUrl + '/hizmetler' },
          { '@type': 'ListItem', position: 3, name: service.title, item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <main id="main" className="wrap service-detail-wrap service-detail-layout">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ServiceDetailHeader title={service.title} />
      <div className="service-detail-copy">
        {service.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        <p>
          Merzifon merkezli atölyemizden Amasya, Suluova, Havza ve Gümüşhacıköy çevresindeki talepler için
          yerinde keşif, fason imalat ve montaj organizasyonu sunuyoruz. Bahçe çevresi uygulamalarında{' '}
          <a href="/hizmetler/tel-orgu-ve-panel-cit-sistemleri">tel örgü ve panel çit sistemleri</a>,
          yapısal çelik işlerinde{' '}
          <a href="/hizmetler/metal-dograma">çelik konstrüksiyon ve metal doğrama</a>, araç ve bina
          girişlerinde{' '}
          <a href="/hizmetler/sundurma-ve-celik-cati-garaj-sistemleri">
            sundurma ve çelik çatı / garaj sistemleri
          </a>
          , kat erişimlerinde ise{' '}
          <a href="/hizmetler/celik-merdiven-ve-platformlar">çelik merdiven ve platformlar</a>{' '}
          sayfalarımızı da inceleyebilirsiniz.
        </p>
      </div>
      <div className={`service-detail-gallery ${applicationPhotos.length === 5 ? styles.galleryFive : styles.gallery}`} aria-label="Demir kapı ve korkuluk uygulama görselleri">
        {applicationPhotos.map((photo, index) => (
          <figure className={styles.photoFigure} key={photo.src}>
            <div className="service-detail-photo">
              <img src={photo.src} alt={photo.alt} loading={index === 0 ? 'eager' : 'lazy'} />
            </div>
            <figcaption className={styles.photoCaption}>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="service-detail-notice">Görseller uygulama referansı niteliğindedir.</p>
      <ServiceSolutions title={service.listTitle} items={service.items} />
      <ServiceDetailActions service={service} />
      <section className={styles.documents} aria-labelledby="technical-documents">
        <h2 id="technical-documents">Teknik kataloglar ({technicalDocuments.length})</h2>
        <div className={styles.documentGrid}>
          {technicalDocuments.map(document => (
            <a className={styles.documentCard} key={document.code}
              id={'katalog-' + document.code.toLowerCase().replace(/\s+/g, '-')}
              href={document.href} target="_blank" rel="noopener noreferrer"
              aria-label={document.code + ' ' + document.name + ' (PDF, yeni sekme)'}>
              <span className={styles.documentIcon} aria-hidden="true">
                <FileText size={68} strokeWidth={1.25} />
                <span className={styles.pdfBadge}>PDF</span>
              </span>
              <strong>{document.code}</strong>
              <span className={styles.documentName}>{document.name}</span>
              {document.draft && <span className={styles.draft}>Taslak · İmalat için onaylı değildir</span>}
              <span className={styles.documentLink}>Teknik Kataloğu İncele <ArrowUpRight size={15} /></span>
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
