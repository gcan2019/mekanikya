import type { Metadata } from 'next';
import { business } from '@/lib/catalog';
import E013FamilyPage from '@/components/e013-family-page';
import {
  e012InquiryProduct,
  e012PageInfo,
  e012ProjectNotes,
  e012SimilarProducts,
  e012SizeOptions,
  e012StandardParts,
} from '@/lib/e012-crate-data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: e012PageInfo.metaTitle,
  description: e012PageInfo.metaDescription,
  alternates: { canonical: business.siteUrl + e012PageInfo.slug },
  openGraph: {
    title: e012PageInfo.title,
    description: e012PageInfo.metaDescription,
    url: business.siteUrl + e012PageInfo.slug,
    type: 'website',
    images: [{ url: business.siteUrl + e012PageInfo.heroImage, alt: e012PageInfo.heroImageAlt }],
  },
};

export default function StackableMetalCratePage() {
  return (
    <E013FamilyPage
      pageInfo={e012PageInfo}
      projectNotes={e012ProjectNotes}
      sizeOptions={e012SizeOptions}
      standardParts={e012StandardParts}
      inquiryProduct={e012InquiryProduct}
      similarProducts={e012SimilarProducts}
    />
  );
}
