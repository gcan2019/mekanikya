import type { Metadata } from 'next';
import { ArrowUpRight, FileText } from 'lucide-react';
import styles from '../demir-kapi-ve-korkuluk-sistemleri/catalog.module.css';
import { business } from '@/lib/catalog';
import IndustrialServiceDetail from '@/components/industrial-service-detail';
import ServiceSolutions from '@/components/service-solutions';
import { getIndustrialServiceBySlug } from '@/lib/industrial-services-data';

const service = getIndustrialServiceBySlug('celik-merdiven-ve-platformlar');

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: business.siteUrl + service.href },
};

const photos = [
  ['Uçak bakımında kullanılan sahanlıklı erişim platformu', 'Mobile_stairs_platform_for_airplane_maintenance.jpg', 'Huxley C SL', 'CC BY-SA 4.0', 'licenses/by-sa/4.0'],
  ['Sabit çelik erişim merdiveni', 'Stairs-6304.jpg', 'David R. Tribble (Loadmaster)', 'CC BY-SA 3.0', 'licenses/by-sa/3.0'],
  ['Tekerlekli bakım merdiveni', 'Mobile_safety_steps.jpg', 'Wikideas1', 'CC0 1.0', 'publicdomain/zero/1.0'],
  ['Konveyör hattı üzerinde iki yönlü geçiş merdiveni', 'Bridge_over_the_conveyor_-_geograph.org.uk_-_1432691.jpg', 'Alan Murray-Rust', 'CC BY-SA 2.0', 'licenses/by-sa/2.0'],
  ['Cepheye sabitlenmiş kafesli dikey merdiven', 'Fluchtleiter_(fcm).jpg', 'Frank C. Müller', 'CC BY-SA 3.0', 'licenses/by-sa/3.0'],
];

export default function CelikMerdivenVePlatformlarPage() {
  return (
    <IndustrialServiceDetail
      service={{
        ...service,
        galleryImages: [
          ...(service.galleryImages ?? []),
          '/images/celik-merdiven-platform/sahanlikli-celik-erisim-platformu.webp',
        ],
        imageNotice: 'Görseller uygulama ve ürün örnekleridir. Mekanikya’nın tamamladığı projeleri göstermez.',
      }}
      imageCaptions={{
        '/images/celik-merdiven-platform/sahanlikli-celik-erisim-platformu.webp': 'END-113 (Çelik Çalışma Platformu)',
      }}
      imageAlts={[
        service.imageAlt,
        'Sabit çelik erişim merdiveni',
        'Konveyör hattı üstü geçiş merdiveni',
        'Tekerlekli bakım merdiveni',
        'Kafesli sabit dikey merdiven',
        'Izgara basamaklı ve korkuluklu sahanlıklı çelik erişim platformu',
      ]}
    >
      <style>{`
        .service-detail-wrap img[src^="/images/celik-merdiven-platform/"] { object-fit: contain; }
        .service-detail-captioned-photo { margin: 0; min-width: 0; }
        .service-detail-captioned-photo figcaption { padding: 8px 6px 13px; text-align: center; color: #214e73; font-size: 14px; line-height: 1.5; font-weight: 600; overflow-wrap: anywhere; }
      `}</style>
      <ServiceSolutions title={service.listTitle} items={service.items} />
      <section className={styles.documents} aria-labelledby="technical-documents">
        <h2 id="technical-documents">Teknik kataloglar (1)</h2>
        <div className={styles.documentGrid}>
          <a className={styles.documentCard}
            id="katalog-end-113"
            href="/images/celik-merdiven-platform/END-113_Makine_Bakim_Platformu_Teknik_Katalog_TR.pdf"
            target="_blank" rel="noopener noreferrer"
            aria-label="END-113 Çelik Çalışma Platformu (PDF, yeni sekme)">
            <span className={styles.documentIcon} aria-hidden="true">
              <FileText size={68} strokeWidth={1.25} />
              <span className={styles.pdfBadge}>PDF</span>
            </span>
            <strong>END-113</strong>
            <span className={styles.documentName}>Çelik Çalışma Platformu</span>
            <span className={styles.documentLink}>Teknik Kataloğu İncele <ArrowUpRight size={15} /></span>
          </a>
        </div>
      </section>
      <details style={{ marginTop: 28 }}>
        <summary>Örnek uygulama fotoğrafları ve lisansları</summary>
        <p>Wikimedia Commons fotoğrafları küçültülerek WebP biçimine dönüştürülmüştür.</p>
        <ul>
          {photos.map(([label, file, author, license, licensePath]) => (
            <li key={file}>
              <a href={`https://commons.wikimedia.org/wiki/File:${file}`}>{label}</a>
              {' — '}{author}{' · '}
              <a href={`https://creativecommons.org/${licensePath}/`}>{license}</a>
            </li>
          ))}
        </ul>
      </details>
    </IndustrialServiceDetail>
  );
}
