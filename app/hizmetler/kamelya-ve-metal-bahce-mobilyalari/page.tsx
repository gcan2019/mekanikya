import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Kamelya, Metal Piknik Masası ve Bahçe Mobilyaları | Mekanikya',
  robots: { index: false, follow: false },
};

export default function GardenFurniturePage() {
  notFound();
}
