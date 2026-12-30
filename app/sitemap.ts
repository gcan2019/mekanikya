import type { MetadataRoute } from 'next';
import { getCatalogItems, getBusinessContent } from '@/lib/site-content';
import { getActiveIndustrialServices } from '@/lib/industrial-services-data';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [, catalog] = await Promise.all([
    getBusinessContent(),
    getCatalogItems(),
  ]);

  const base = 'https://mekanikya.com.tr';

  const activeServicePaths = getActiveIndustrialServices().map((service) => service.href);

  const fixed = Array.from(
    new Set([
      '',
      '/fabrika-ici-tasima',
      '/kurumsal',
      '/urunler',
      '/metal-sekillendirme-makineleri',
      '/hizmetler',
      ...activeServicePaths,
      '/hizmetler/makine-restorasyonu',
      '/hizmetler/celik-merdiven-ve-platformlar',
      '/hizmetler/tersine-muhendislik-ve-teknik-cizim',
      '/ornek-calismalar',
      '/ornek-calismalar/sebze-dograma-bicaklari',
      '/iletisim',
      '/iade-politikasi',
      '/mesafeli-satis-sozlesmesi',
      '/on-bilgilendirme-formu',
      '/kvkk',
    ]),
  );

  const now = new Date();

  return [
    ...fixed.map((path) => ({
      url: `${base}${path}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: path === '' ? 1.0 : 0.8,
    })),
    ...catalog
      .filter((item) => item.status !== 'inactive')
      .map((item) => ({
        url: `${base}/${item.id}`,
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority: 0.9,
      })),
  ];
}
