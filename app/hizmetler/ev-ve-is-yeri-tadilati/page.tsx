import type { Metadata } from 'next';
import { business } from '@/lib/catalog';
import { getIndustrialServiceBySlug } from '@/lib/industrial-services-data';
import { ServiceDetailHeader, ServiceDetailActions } from '@/components/industrial-service-detail';

const service = getIndustrialServiceBySlug('ev-ve-is-yeri-tadilati');
const baseUrl = business.siteUrl || 'https://mekanikya.com.tr';
const canonicalUrl = baseUrl + service.href;
const steps = [
  ['Yerinde keşif', 'Yapılacak işleri ve müşteri beklentilerini belirliyoruz.'],
  ['Planlama', 'İş sırasını, malzeme ihtiyaçlarını ve uygulama kapsamını oluşturuyoruz.'],
  ['Usta organizasyonu', 'Yapılacak işe uygun ustaların koordinasyonunu sağlıyoruz.'],
  ['Yerinde iş takibi', 'Uygulama sürecini sahada takip ediyor, işlerin ilerleyişini kontrol ediyoruz.'],
  ['Teslim', 'Kararlaştırılan işlerin tamamlanmasını takip ederek teslim sürecini organize ediyoruz.'],
];
export const metadata: Metadata = {
  title: { absolute: service.metaTitle },
  description: service.metaDescription,
  alternates: { canonical: canonicalUrl },
  robots: { index: true, follow: true },
  openGraph: {
    title: service.metaTitle, description: service.metaDescription, url: canonicalUrl,
    siteName: business.name, locale: 'tr_TR', type: 'website',
    ...(!service.imagePlaceholders?.[0] ? { images: [{ url: baseUrl + service.image, alt: service.imageAlt }] } : {}),
  },
};

export default function RenovationPage() {
  const images = [service.image, ...(service.galleryImages ?? [])];
  const placeholders = service.imagePlaceholders;
  const slotAlts: Record<number, string> = {
    0: service.imageAlt,
    4: 'Köy evi yenileme kapsamında dış cephe sıva, PVC pencere ve mermer denizlik uygulaması',
  };
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.metaDescription,
    url: canonicalUrl,
    serviceType: 'Tadilat organizasyonu, uygulama koordinasyonu ve yerinde iş takibi',
    provider: { '@id': baseUrl + '/#organization' },
    areaServed: ['Merzifon', 'Amasya'],
  };
  return (
    <main id="main" className="wrap service-detail-wrap service-detail-layout">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ServiceDetailHeader title={service.title} />
      <div className="service-detail-copy">
        <p><strong>Merzifon / Amasya</strong></p>
        {service.paragraphs.map(p => <p key={p}>{p}</p>)}
        <h2>{service.listTitle}</h2>
        <ul style={{ paddingLeft: 24, listStyleType: 'disc' }}>
          {service.items.map(item => <li key={item}>{item}</li>)}
        </ul>
        <h2>Tadilat sürecinizi nasıl yönetiyoruz?</h2>
        {steps.map(([title, description]) => <p key={title}><strong>{title}:</strong> {description}</p>)}
        <p>Merzifon dışında yaşayan veya tadilat sürecine zaman ayıramayan müşterilerimiz için de düzenli bilgilendirme ve fotoğraflı ilerleme takibi sunuyoruz.</p>
        <p><strong>{service.ctaTitle}</strong></p>
        <p>{service.ctaText}</p>
      </div>
      <div className="service-detail-gallery" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 16 }} aria-label="Tadilat uygulama galerisi">
        {images.map((src, i) => {
          const placeholder = placeholders?.[i];
          return (
            <div key={src} style={{ aspectRatio: '16 / 10', overflow: 'hidden', background: '#f4f6f8', border: '1px solid #e2e8f0', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
              {placeholder ? (
                <span style={{ padding: 16, color: '#475569', fontWeight: 600 }}>{String(i + 1).padStart(2, '0')} — {placeholder}</span>
              ) : (
                <img src={src} alt={slotAlts[i] ?? service.title + ' uygulama örneği ' + (i + 1)} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} loading={i === 0 ? 'eager' : 'lazy'} />
              )}
            </div>
          );
        })}
      </div>
      {(!placeholders?.length || placeholders.some(p => !p)) && service.imageNotice && <p className="service-detail-notice">{service.imageNotice}</p>}
      <ServiceDetailActions service={service} />
    </main>
  );
}
