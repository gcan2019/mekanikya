import type { Metadata } from 'next';
import { business } from '@/lib/catalog';
import IndustrialServiceDetail from '@/components/industrial-service-detail';
import { getIndustrialServiceBySlug } from '@/lib/industrial-services-data';

const service = getIndustrialServiceBySlug('calisma-tezgahlari');

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: business.siteUrl + service.href },
};

export default function CalismaTezgahlariPage() {
  return <IndustrialServiceDetail service={service} />;
}
