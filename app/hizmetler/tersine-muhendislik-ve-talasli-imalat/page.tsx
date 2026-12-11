import type { Metadata } from 'next';
import { business } from '@/lib/catalog';
import IndustrialServiceDetail from '@/components/industrial-service-detail';
import { getIndustrialServiceBySlug } from '@/lib/industrial-services-data';

const service = getIndustrialServiceBySlug('tersine-muhendislik-ve-talasli-imalat');

export const metadata: Metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: business.siteUrl + service.href },
};

export default function TersineMuhendislikVeTalasliImalatPage() {
  return <IndustrialServiceDetail service={service} />;
}
