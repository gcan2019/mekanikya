import type { Metadata } from 'next';
export const dynamic = 'force-dynamic';
import { business } from '@/lib/catalog';
import E013FamilyPage from '@/components/e013-family-page';
import {
  e013InquiryProduct,
  e013PageInfo,
  e013ProjectNotes,
  e013SizeOptions,
  e013StandardParts,
  workbenchSimilarProducts,
} from '@/lib/e013-workbench-data';

export const metadata: Metadata = {
  title: e013PageInfo.metaTitle,
  description: e013PageInfo.metaDescription,
  alternates: { canonical: business.siteUrl + e013PageInfo.slug },
  openGraph: {
    title: e013PageInfo.title,
    description: e013PageInfo.metaDescription,
    url: business.siteUrl + e013PageInfo.slug,
    type: 'website',
    images: [{ url: business.siteUrl + e013PageInfo.heroImage, alt: e013PageInfo.heroImageAlt }],
  },
};

export default function IndustrialWorkbenchPage() {
  return (
    <E013FamilyPage
      pageInfo={e013PageInfo}
      projectNotes={e013ProjectNotes}
      sizeOptions={e013SizeOptions}
      standardParts={e013StandardParts}
      inquiryProduct={e013InquiryProduct}
      similarProducts={workbenchSimilarProducts}
    />
  );
}
