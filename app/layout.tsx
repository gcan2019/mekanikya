import type { Metadata } from 'next';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import FloatingWhatsapp from '@/components/floating-whatsapp';
import ConversionTracker from '@/components/conversion-tracker';
import { getBusinessContent, getCatalogItems } from '@/lib/site-content';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL('https://mekanikya.com.tr'),
  verification: {
    google: 'kqT1RXH6_ZG9K497UMbgxj2umvveSEn1Jw9qG4Pwb4U',
  },
  title: 'Mekanikya | Endüstriyel Ekipmanlar',
  description: 'Konveyör, taşıma ve depolama ekipmanları için ürün kataloğu, teknik bilgiler ve teklif talepleri.',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/brand/mekanikya-icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    siteName: 'Mekanikya',
    images: [
      {
        url: '/brand/mekanikya-og.png',
        width: 1200,
        height: 630,
        alt: 'Mekanikya — Makine ve Atölye Ekipmanları',
      },
    ],
  },
};
export const dynamic = 'force-dynamic';
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [business, items] = await Promise.all([getBusinessContent(), getCatalogItems()]);
  const siteUrl = (business.siteUrl || 'https://mekanikya.com.tr').replace(/\/$/, '');
  const orgLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteUrl}/#brand`,
    name: business.name,
    url: siteUrl,
    logo: `${siteUrl}/brand/mekanikya-icon-512.png`,
  };
  return (
    <html lang="tr">
      <head>
        <meta name="google-site-verification" content="4q0hDEWOkboHBKmIY6d8em_TexBtgi54wM6kZgy5BFI" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
        />
        <a className="skip-link" href="#main">İçeriğe geç</a>
        <SiteHeader business={business} />
        {children}
        <FloatingWhatsapp whatsapp={business.whatsapp} />
        <SiteFooter business={business} items={items} />
        <ConversionTracker />
      </body>
    </html>
  );
}
