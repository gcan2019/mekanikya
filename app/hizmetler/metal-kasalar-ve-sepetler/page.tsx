import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Metal Kasalar ve Sepetler | Mekanikya',
  robots: { index: false, follow: false },
};

export default function MetalKasalarVeSepetlerPage() {
  notFound();
}
