import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowUpRight, FileText } from 'lucide-react';
import { business } from '@/lib/catalog';
import { activeIndustrialServiceSlugs, getActiveIndustrialServices, getIndustrialServiceBySlug } from '@/lib/industrial-services-data';
import { ServiceDetailHeader, ServiceDetailActions } from '@/components/industrial-service-detail';
import ServiceSolutions from '@/components/service-solutions';
import { applicationPhotos, technicalDocuments } from './gallery-data';
import styles from '../demir-kapi-ve-korkuluk-sistemleri/catalog.module.css';

const service = getIndustrialServiceBySlug('metal-dograma');
const isActive = activeIndustrialServiceSlugs.includes(service.slug);
const baseUrl = business.siteUrl || 'https://mekanikya.com.tr';
const canonicalUrl = baseUrl + service.href;
const relatedServices = getActiveIndustrialServices().filter(item => [
  'tel-orgu-ve-panel-cit-sistemleri', 'demir-kapi-ve-korkuluk-sistemleri',
  'celik-merdiven-ve-platformlar',
].includes(item.slug));

export const metadata: Metadata = {
  title: { absolute: service.metaTitle },
  description: service.metaDescription,
  alternates: { canonical: canonicalUrl },
  robots: { index: isActive, follow: isActive },
  openGraph: {
    title: service.metaTitle,
    description: service.metaDescription,
    url: canonicalUrl,
    siteName: business.name,
    locale: 'tr_TR',
    images: [{ url: baseUrl + applicationPhotos[0].src, alt: applicationPhotos[0].alt }],
    type: 'website',
  },
};

export default function MetalDogramaPage() {
  if (!isActive) notFound();
  return (
    <main id="main" className="wrap service-detail-wrap service-detail-layout">
      <ServiceDetailHeader title={service.title} />
      <div className="service-detail-copy">
        {service.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        <p>Açık garaj, araç sundurması ve çatı kapatma ihtiyaçlarınız için <a href="/hizmetler/sundurma-ve-celik-cati-garaj-sistemleri">Sundurma ve Çelik Çatı / Garaj Sistemleri</a> hizmetimizi inceleyebilirsiniz.</p>
      </div>
      <div className={`service-detail-gallery ${applicationPhotos.length === 5 ? styles.galleryFive : styles.gallery}`} aria-label="Çelik konstrüksiyon ve metal doğrama uygulama görselleri">
        {applicationPhotos.map((photo, index) => (
          <figure className={styles.photoFigure} key={photo.src}>
            <div className="service-detail-photo">
              <img src={photo.src} alt={photo.alt} loading={index === 0 ? 'eager' : 'lazy'} />
            </div>
            <figcaption className={styles.photoCaption}>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="service-detail-notice">Görseller uygulama referansı niteliğindedir; Mekanikya’nın tamamladığı müşteri projeleri olarak sunulmaz. CK-01A-TR çelik konstrüksiyon modeli ön tasarım niteliğindedir; nihai kesitler, çatı sistemi, bağlantılar ve ankrajlar uygulama koşullarına ve mühendislik hesaplarına göre belirlenir.</p>
      <ServiceSolutions title={service.listTitle} items={service.items} />
      <section aria-labelledby="metal-real-workshop" style={{ margin: '34px 0 18px' }}>
        <h2 id="metal-real-workshop" style={{ fontSize: 22, fontWeight: 700, color: '#122d40', marginBottom: 14 }}>
          Gerçek atölye ölçüm ve hizalama çalışması
        </h2>
        <figure className={styles.photoFigure} style={{ maxWidth: 460 }}>
          <div className="service-detail-photo" style={{ aspectRatio: '3 / 4', background: '#f8fafc' }}>
            <img
              src="/images/metal-dograma/metal_01_paslanmaz_boru_olcum.webp"
              alt="Hassas silindir / boru parça hizalama ve ölçüm kontrolü"
              width={1200}
              height={2005}
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <figcaption className={styles.photoCaption}>
            Hassas silindir / boru parça hizalama ve ölçüm kontrolü
          </figcaption>
        </figure>
      </section>
      <ServiceDetailActions service={service} />
      <section className={styles.documents} aria-labelledby="technical-documents">
        <h2 id="technical-documents">Teknik kataloglar ({technicalDocuments.length})</h2>
        <div className={styles.documentGrid}>
          {technicalDocuments.map(document => (
            <a className={styles.documentCard} key={document.code}
              id={'katalog-' + document.code.toLowerCase()}
              href={document.href} target="_blank" rel="noopener noreferrer"
              aria-label={document.code + ' ' + document.name + ' (PDF, yeni sekme)'}>
              <span className={styles.documentIcon} aria-hidden="true">
                <FileText size={68} strokeWidth={1.25} />
                <span className={styles.pdfBadge}>PDF</span>
              </span>
              <strong>{document.code}</strong>
              <span className={styles.documentName}>{document.name}</span>
              <span className={styles.draft}>{document.code === 'CK-01A-TR' ? 'Ön tasarım · İmalat onayı içermez' : 'Örnek tasarım · Ölçüye göre uyarlanabilir'}</span>
              <span className={styles.documentLink}>Teknik Kataloğu İncele <ArrowUpRight size={15} /></span>
            </a>
          ))}
        </div>
      </section>
      {relatedServices.length > 0 && (
        <div className="service-detail-copy" style={{ marginTop: 28 }}>
          <p>
            Projenizin diğer ihtiyaçları için{' '}
            {relatedServices.map((item, index) => (
              <span key={item.slug}>
                {index > 0 ? (index === relatedServices.length - 1 ? ' ve ' : ', ') : ''}
                <a href={item.href}>{item.title}</a>
              </span>
            ))}{' '}
            hizmetlerimizi de inceleyebilirsiniz.
          </p>
        </div>
      )}
    </main>
  );
}
