import type { Metadata } from 'next';
import { business } from '@/lib/catalog';
import { getActiveIndustrialServices, getIndustrialServiceBySlug } from '@/lib/industrial-services-data';
import IndustrialServiceDetail from '@/components/industrial-service-detail';
import ServiceSolutions from '@/components/service-solutions';
import styles from './fence-seo.module.css';

const service = getIndustrialServiceBySlug('tel-orgu-ve-panel-cit-sistemleri');
const baseUrl = business.siteUrl || 'https://mekanikya.com.tr';
const canonicalUrl = baseUrl + service.href;
const relatedServices = getActiveIndustrialServices().filter((item) => item.slug !== service.slug);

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

const descriptions = [
  service.imageAlt,
  'Bahçe çiti uygulaması kapsamında yeşil çim çit ve metal kapı saha fotoğrafı',
  'Fabrika ve işletme çevresinde panel çit çevirme uygulaması',
  'Beton bahçe duvarı üzerinde galvaniz panel çit uygulaması',
  'Panel çit, direk ve kelepçe bağlantı detayı',
];

const pricingFactors = [
  {
    label: 'Toplam hat uzunluğu (metre)',
    text: 'Çevrilecek bahçe, tarla veya sanayi sahasının toplam metre uzunluğu malzeme ve işçilik miktarını belirler.',
  },
  {
    label: 'Çit tipi',
    text: 'Galvaniz veya PVC kaplı tel örgü, galvaniz panel çit ve yeşil çim çit sistemleri farklı tel, panel ve aksesuar bileşenlerine sahiptir.',
  },
  {
    label: 'Yükseklik, tel kalınlığı ve göz aralığı',
    text: 'İstenen çit yüksekliği ile tel çapı ve göz aralığı kullanılacak direk ve panel yoğunluğunu doğrudan etkiler.',
  },
  {
    label: 'Zemin veya beton duvar üstü montaj durumu ve eğim',
    text: 'Toprak zeminde betonlu direk dikimi ile mevcut beton bahçe duvarı üzerine dübelli ankraj montajı farklı hazırlık gerektirir.',
  },
  {
    label: 'Direk, payanda, kelepçe ve bahçe kapısı ihtiyacı',
    text: 'Köşe ve sonlandırma payandaları, gergi telleri, bağlantı kelepçeleri ve yaya/araç geçiş kapıları toplam kapsama dahil edilir.',
  },
  {
    label: 'Montaj dahil anahtar teslim veya yalnızca malzeme kapsamı',
    text: 'Yerinde keşif ve anahtar teslim montajlı uygulama ile yalnızca malzeme temini seçenekleri teklifte ayrı kalemler halinde netleştirilir.',
  },
];

const faqItems = [
  {
    question: 'Bahçe çiti fiyatları neye göre hesaplanır?',
    answer:
      'Bahçe çiti fiyatları; çevrilecek hattın toplam metre uzunluğu, seçilen tel örgü, galvaniz panel çit veya çim çit sistemi, çit yüksekliği, zemin ya da duvar üstü montaj durumu ve kapı ihtiyacına göre yerinde keşif veya paylaşılan ölçüler üzerinden projeye özel hesaplanır.',
  },
  {
    question: 'Çit çevirme fiyatları montaj dahil mi hesaplanır?',
    answer:
      'Tekliflerimizde kullanılacak çit malzemeleri ile direk dikimi, betonlama veya duvar üstü ankraj ve gerdirme işlemlerini kapsayan montaj bedeli kapsamınıza göre açıkça belirtilir; anahtar teslim montajlı veya yalnızca malzeme seçenekleri için teklif alabilirsiniz.',
  },
  {
    question: 'Tel örgü mü, panel çit mi yoksa çim çit mi tercih edilmelidir?',
    answer:
      'Geniş tarım arazileri ve ekonomik çevre çevirme işlerinde tel örgü; müstakil bahçe, site ve sanayi tesislerinde rijit görünüm için galvaniz panel çit; mahremiyet ve dekoratif görünüm istenen bahçe çevrelerinde ise yeşil çim çit yaygın olarak tercih edilir.',
  },
  {
    question: 'Merzifon dışında hangi bölgelerde çit çevirme hizmeti veriyorsunuz?',
    answer:
      'Merzifon merkezli olarak Amasya, Suluova, Havza, Gümüşhacıköy ve çevre ilçelerde bahçe çiti, tel örgü ve panel çit uygulamaları için keşif, malzeme tedariki ve montaj hizmeti sunuyoruz.',
  },
];

export default function FencePage() {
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
        serviceType: 'Bahçe çiti, tel örgü ve panel çit temini ile montaj hizmeti',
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
                name: 'Bahçe Çiti ve Çevre Çit Çevirme Uygulamaları',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Galvaniz ve PVC Kaplı Tel Örgü Montajı',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Panel Çit ve Çim Çit Sistemleri',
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
      {
        '@type': 'FAQPage',
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <IndustrialServiceDetail service={service} imageAlts={descriptions}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <ServiceSolutions title={service.listTitle} items={service.items} id="cit-cozumleri" />

      <section className={styles.section} aria-labelledby="cit-fiyatlari">
        <h2 id="cit-fiyatlari">Çit Çevirme ve Bahçe Çiti Fiyatları Nasıl Belirlenir?</h2>
        <p className={styles.intro}>
          Çit çevirme fiyatları ve bahçe çiti fiyatları her sahanın ölçüsüne, zemin yapısına ve seçilen çit sistemine göre
          değişir. Doğru ve şeffaf bir fiyat teklifi hazırlayabilmemiz için aşağıdaki temel kalemler esas alınır:
        </p>
        <ul className={styles.factorList}>
          {pricingFactors.map((factor) => (
            <li key={factor.label}>
              <strong>{factor.label}:</strong> {factor.text}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="cit-sss">
        <h2 id="cit-sss">Çit Çevirme ve Bahçe Çiti Hakkında Sıkça Sorulan Sorular</h2>
        <div className={styles.faqList}>
          {faqItems.map((item, index) => (
            <details className={styles.faqItem} key={item.question} open={index === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {relatedServices.length > 0 && (
        <div className={styles.related}>
          <p>
            Çevre çit uygulamanızı tamamlayan{' '}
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
    </IndustrialServiceDetail>
  );
}
