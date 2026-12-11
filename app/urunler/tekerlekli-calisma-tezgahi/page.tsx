import type { Metadata } from 'next';
export const dynamic = 'force-dynamic';
import { business } from '@/lib/catalog';
import E013FamilyPage from '@/components/e013-family-page';
import {
  e013WheeledInquiryProduct,
  e013WheeledPageInfo,
  e013WheeledProjectNotes,
  e013WheeledSizeOptions,
  e013WheeledStandardParts,
  workbenchSimilarProducts,
} from '@/lib/e013-workbench-data';

export const metadata: Metadata = {
  title: e013WheeledPageInfo.metaTitle,
  description: e013WheeledPageInfo.metaDescription,
  alternates: { canonical: business.siteUrl + e013WheeledPageInfo.slug },
  openGraph: {
    title: e013WheeledPageInfo.title,
    description: e013WheeledPageInfo.metaDescription,
    url: business.siteUrl + e013WheeledPageInfo.slug,
    type: 'website',
    images: [{ url: business.siteUrl + e013WheeledPageInfo.heroImage, alt: e013WheeledPageInfo.heroImageAlt }],
  },
};

export default function WheeledWorkbenchPage() {
  return (
    <E013FamilyPage
      pageInfo={e013WheeledPageInfo}
      projectNotes={e013WheeledProjectNotes}
      sizeOptions={e013WheeledSizeOptions}
      standardParts={e013WheeledStandardParts}
      inquiryProduct={e013WheeledInquiryProduct}
      similarProducts={workbenchSimilarProducts}
    />
  );
}
