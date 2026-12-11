import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Makine Şase ve Gövdeleri | Mekanikya',
  robots: { index: false, follow: false },
};

export default function MakineSaseVeGovdeleriPage() {
  notFound();
}
