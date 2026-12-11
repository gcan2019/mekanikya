import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Tesis İçi Metal Tadilat | Mekanikya',
  robots: { index: false, follow: false },
};

export default function TesisIciTadilatVeSasePage() {
  notFound();
}
