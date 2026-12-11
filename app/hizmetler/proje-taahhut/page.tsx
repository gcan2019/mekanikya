import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Özel Mekanik Tasarım ve İmalat | Mekanikya',
  robots: { index: false, follow: false },
};

export default function ProjeTaahhutPage() {
  notFound();
}
