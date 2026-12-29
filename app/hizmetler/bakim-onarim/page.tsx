import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { business } from '@/lib/catalog';
import IndustrialServiceDetail from '@/components/industrial-service-detail';
import ServiceSolutions from '@/components/service-solutions';
import { activeIndustrialServiceSlugs, getIndustrialServiceBySlug } from '@/lib/industrial-services-data';

const service = getIndustrialServiceBySlug('bakim-onarim');

const isActive = activeIndustrialServiceSlugs.includes(service.slug);

export const metadata: Metadata = {
  robots: { index: isActive, follow: isActive },
  title: { absolute: service.metaTitle },
  description: service.metaDescription,
  alternates: { canonical: business.siteUrl + service.href },
};

export default function BakimOnarimPage() {
  if (!isActive) notFound();
  return (
    <IndustrialServiceDetail service={service}>
      <ServiceSolutions title={service.listTitle} items={service.items} />
    </IndustrialServiceDetail>
  );
}
