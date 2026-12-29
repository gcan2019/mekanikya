import type { Metadata } from 'next';
import IndustrialServiceDetail from '@/components/industrial-service-detail';
import ServiceSolutions from '@/components/service-solutions';
import { business } from '@/lib/catalog';
import { activeIndustrialServiceSlugs, getIndustrialServiceBySlug } from '@/lib/industrial-services-data';

const service = getIndustrialServiceBySlug('sundurma-ve-celik-cati-garaj-sistemleri');
const isActive = activeIndustrialServiceSlugs.includes(service.slug);

export const metadata: Metadata = {
  robots: { index: isActive, follow: isActive },
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: business.siteUrl + service.href },
};

const photographs = [
  ['Carport_with_storage', 'Depolu araç sundurması', 'Philipp König', 'by-sa/4.0', 'CC BY-SA 4.0'],
  ['Design_Rows_Carport', 'Sıralı otopark sundurması', 'Philipp König', 'by-sa/4.0', 'CC BY-SA 4.0'],
  ['Single_Carport_with_storeroom', 'Tek araçlık depolu sundurma', 'Philipp König', 'by-sa/4.0', 'CC BY-SA 4.0'],
  ['Carport_In_Front_Of_Garages', 'Garaj önü sundurması', 'Andreas -horn- Hornig', 'by-sa/3.0', 'CC BY-SA 3.0'],
  ['Metal_Roof', 'Metal çatı kaplama detayı', 'Bodmyish', 'by/4.0', 'CC BY 4.0'],
];

export default function SundurmaPage() {
  // Keep this service reachable from the steel construction page without adding it to the overview.
  return (
    <IndustrialServiceDetail service={service}>
      <ServiceSolutions title={service.listTitle} items={service.items} />
      <p style={{ marginTop: 32 }}>
        Kapı, korkuluk ve diğer taşıyıcı çelik imalatları için{' '}
        <a href="/hizmetler/metal-dograma">Çelik Konstrüksiyon ve Metal Doğrama</a> hizmetimizi inceleyebilirsiniz.
      </p>
      <details id="gorsel-kaynaklari" style={{ marginTop: 24 }}>
        <summary>Referans görsellerinin kaynakları ve lisansları</summary>
        <p>Wikimedia Commons görselleri sayfaya uygun boyutta WebP biçimine dönüştürülmüştür.</p>
        <ul>
          {photographs.map(([file, label, author, license, licenseName]) => (
            <li key={file}>
              <a href={`https://commons.wikimedia.org/wiki/File:${file}.jpg`}>{label}</a>
              {' — '}{author}{' · '}
              <a href={`https://creativecommons.org/licenses/${license}/`}>{licenseName}</a>
            </li>
          ))}
        </ul>
      </details>
    </IndustrialServiceDetail>
  );
}
