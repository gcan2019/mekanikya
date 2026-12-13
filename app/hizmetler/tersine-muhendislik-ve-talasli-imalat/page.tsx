import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { business } from '@/lib/catalog';
import IndustrialServiceDetail from '@/components/industrial-service-detail';
import { activeIndustrialServiceSlugs, getIndustrialServiceBySlug } from '@/lib/industrial-services-data';

const service = getIndustrialServiceBySlug('tersine-muhendislik-ve-talasli-imalat');

const isActive = activeIndustrialServiceSlugs.includes(service.slug);

export const metadata: Metadata = {
  robots: { index: isActive, follow: isActive },
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: business.siteUrl + service.href },
};

export default function TersineMuhendislikVeTalasliImalatPage() {
  if (!isActive) notFound();
  return <IndustrialServiceDetail service={service} />;
}
