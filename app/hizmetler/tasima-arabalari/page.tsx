import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Taşıma Arabaları | Mekanikya',
  robots: { index: false, follow: false },
};

export default function TasimaArabalariPage() {
  notFound();
}
