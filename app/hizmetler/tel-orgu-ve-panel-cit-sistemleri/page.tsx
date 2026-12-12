import { getIndustrialServiceBySlug } from '@/lib/industrial-services-data';
import { business } from '@/lib/catalog';
import IndustrialServiceDetail from '@/components/industrial-service-detail';

const service = getIndustrialServiceBySlug('tel-orgu-ve-panel-cit-sistemleri');
export const metadata = {
  title: { absolute: service.metaTitle },
  description: service.metaDescription,
  alternates: { canonical: business.siteUrl + service.href },
};

const descriptions = [
  service.imageAlt,
  'Bahçe çevresindeki yeşil çim çit ve metal kapı saha fotoğrafı',
  'Fabrika çevresinde panel çit',
  'Beton bahçe duvarı üzerinde panel çit',
  'Panel, direk ve kelepçe bağlantı detayı',
];

export default function FencePage() {
  return <IndustrialServiceDetail service={service} imageAlts={descriptions} />;
}
