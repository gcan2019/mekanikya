import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { business } from '@/lib/catalog';
import IndustrialServiceDetail from '@/components/industrial-service-detail';
import { activeIndustrialServiceSlugs, getIndustrialServiceBySlug } from '@/lib/industrial-services-data';

const service = getIndustrialServiceBySlug('metal-dograma');

const isActive = activeIndustrialServiceSlugs.includes(service.slug);

export const metadata: Metadata = {
  robots: { index: isActive, follow: isActive },
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: business.siteUrl + service.href },
};

export default function MetalDogramaPage() {
  if (!isActive) notFound();
  return (
    <IndustrialServiceDetail service={service}>
      <p style={{ marginTop: 32 }}>
        Demir kapı, bahçe kapısı, balkon ve merdiven korkulukları için{' '}
        <a href="/hizmetler/demir-kapi-ve-korkuluk-sistemleri">Demir Kapı ve Korkuluk Sistemleri</a> sayfamızı,
        araç park alanları, bina girişleri ve yükleme alanlarının üzerini kapatmak için{' '}
        <a href="/hizmetler/sundurma-ve-celik-cati-garaj-sistemleri">sundurma, çelik çatı ve garaj sistemlerimizi</a> inceleyebilirsiniz.
      </p>
    </IndustrialServiceDetail>
  );
}
