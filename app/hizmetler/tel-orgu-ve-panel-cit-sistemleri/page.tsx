import { getIndustrialServiceBySlug } from '@/lib/industrial-services-data';
import { business } from '@/lib/catalog';

const service = getIndustrialServiceBySlug('tel-orgu-ve-panel-cit-sistemleri');
export const metadata = {
  title: { absolute: service.metaTitle },
  description: service.metaDescription,
  alternates: { canonical: business.siteUrl + service.href },
};

const descriptions = [
  service.imageAlt,
  'Tarım arazisinde galvanizli tel örgü',
  'Fabrika çevresinde panel çit',
  'Beton bahçe duvarı üzerinde panel çit',
  'Panel, direk ve kelepçe bağlantı detayı',
];

export default function FencePage() {
  const images = [service.image, ...(service.galleryImages ?? [])];
  return (
    <main id="main" className="wrap fence-detail service-detail-layout">
      <style>{`
        .fence-detail { padding-block: 28px 64px; }
        .fence-detail h1 { margin: 16px 0 24px; font-size: clamp(28px,4vw,40px); line-height: 1.15; }
        .fence-copy { max-width: 108ch; color: #374151; line-height: 1.75; }
        .fence-copy p { margin: 0 0 12px; }
        .fence-gallery { width: 100%; display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 6px; margin: 28px 0; }
        .fence-gallery img { width: 100%; height: 100%; aspect-ratio: 3/2; object-fit: cover; display: block; }
        .fence-gallery img:first-child { grid-area: 1/1/3/3; }
        .fence-actions { display: flex; flex-wrap: wrap; gap: 12px; }
        @media(max-width: 640px) {
          .fence-detail { padding-block: 24px 48px; }
          .fence-gallery { grid-template-columns: repeat(2,minmax(0,1fr)); }
          .fence-gallery img:first-child { grid-area: auto / span 2; }
        }
      `}</style>
      <a href="/hizmetler">← Hizmetlerimiz</a>
      <h1>{service.title}</h1>
      <div className="fence-copy">{service.paragraphs.map(p => <p key={p}>{p}</p>)}</div>
      <div className="fence-gallery">{images.map((src, i) => <img key={src} src={src} alt={descriptions[i]} />)}</div>
      <div className="fence-actions">
        <a className="cta" href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(service.whatsappMessage)}`} target="_blank" rel="noopener noreferrer">{service.ctaButton}</a>
        <a className="cta-ghost" href={'tel:' + business.phone}>{business.phoneDisplay}</a>
      </div>
    </main>
  );
}