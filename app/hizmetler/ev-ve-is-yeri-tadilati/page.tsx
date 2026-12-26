import type { Metadata } from 'next';
import { business } from '@/lib/catalog';
import { getIndustrialServiceBySlug } from '@/lib/industrial-services-data';
import { ServiceDetailHeader, ServiceDetailActions } from '@/components/industrial-service-detail';
import RenovationGallery, { type RenovationGroup } from './renovation-gallery';
import styles from './renovation-gallery.module.css';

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

const renovationGroups: RenovationGroup[] = [
  {
    code: '01',
    title: 'Duvar ve sıva yenileme',
    slides: [
      {
        src: '/images/ev-ve-is-yeri-tadilati/duvar-01-yeni-tugla-duvar.webp',
        alt: 'Eski yapı bitişiğinde beton hatıl üzerine yeni örülen tuğla duvar uygulaması',
        caption: 'Yeni örülen tuğla duvar ve yapı birleşimi',
      },
      {
        src: '/images/ev-ve-is-yeri-tadilati/01-ev-tadilati-saha-takibi.webp',
        alt: 'Ev ve yapı tadilatı kapsamında tuğla duvar örme uygulaması',
        caption: 'İskele üzerinde tuğla duvar örme uygulaması',
      },
      {
        src: '/images/ev-ve-is-yeri-tadilati/duvar-03-hizali-tugla-orme.webp',
        alt: 'İp çekilerek hizalanmış yeni tuğla duvar sıraları ve harç hazırlığı',
        caption: 'İp çekilmiş tuğla sıraları ve harç hazırlığı',
      },
      {
        src: '/images/ev-ve-is-yeri-tadilati/duvar-04-tugla-duvar-cephe.webp',
        alt: 'Beton hatıl üzerine tamamlanmış tam boy tuğla duvar cephesi',
        caption: 'Tamamlanan tuğla duvar cephesi',
      },
      {
        src: '/images/ev-ve-is-yeri-tadilati/duvar-05-sivali-duvar-bitmis.webp',
        alt: 'Dış cephe çimento sıvası tamamlanmış yeni duvar görünümü',
        caption: 'Dış cephe sıvası tamamlanmış yeni duvar',
      },
    ],
  },
  {
    code: '02',
    title: 'Banyo yenileme',
  },
  {
    code: '03',
    title: 'Mutfak yenileme',
  },
  {
    code: '04',
    title: 'Boya, badana ve parke uygulaması',
  },
  {
    code: '05',
    title: 'Köy evi yenileme',
    slides: [
      {
        src: '/images/ev-ve-is-yeri-tadilati/05-koy-evi-yenileme.webp',
        alt: 'Köy evi yenileme kapsamında dış cephe sıva, PVC pencere ve mermer denizlik uygulaması',
        caption: 'Dış cephe sıva ve yeni PVC pencere görünümü',
      },
      {
        src: '/images/ev-ve-is-yeri-tadilati/koy-evi-02-pencere-montaji.webp',
        alt: 'Köy evi duvarında sıva öncesi yeni çift kanatlı PVC pencere ve mermer denizlik montajı',
        caption: 'Sıva öncesi yeni PVC pencere ve denizlik montajı',
      },
    ],
  },
  {
    code: '06',
    title: 'Komple daire tadilatı',
  },
];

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
    type: 'website',
    ...(!service.imagePlaceholders?.[0] ? { images: [{ url: baseUrl + service.image, alt: service.imageAlt }] } : {}),
  },
};

export default function RenovationPage() {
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
      <div className={`service-detail-copy ${styles.copy}`}>
        <p><strong>Merzifon / Amasya</strong></p>
        {service.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <h2>{service.listTitle}</h2>
        <ul className={styles.scopeList}>
          {service.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2>Tadilat sürecinizi nasıl yönetiyoruz?</h2>
        {steps.map(([title, description]) => (
          <p key={title}>
            <strong>{title}:</strong> {description}
          </p>
        ))}
        <p>
          Merzifon dışında yaşayan veya tadilat sürecine zaman ayıramayan müşterilerimiz için de düzenli bilgilendirme ve
          fotoğraflı ilerleme takibi sunuyoruz.
        </p>
        <p className={styles.ctaTitle}><strong>{service.ctaTitle}</strong></p>
        <p>{service.ctaText}</p>
      </div>
      <RenovationGallery groups={renovationGroups} />
      {service.imageNotice && <p className="service-detail-notice">{service.imageNotice}</p>}
      <ServiceDetailActions service={service} />
    </main>
  );
}
