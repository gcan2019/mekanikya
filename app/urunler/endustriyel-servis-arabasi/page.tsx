import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { e011PageInfo } from '@/lib/e011-cart-data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: e011PageInfo.metaTitle,
  description: e011PageInfo.metaDescription,
  robots: { index: false, follow: false },
};

export default function ServiceCartPage() {
  notFound();
}
