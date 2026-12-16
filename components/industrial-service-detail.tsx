import { ArrowLeft, MessageCircle, Phone } from 'lucide-react';
import { business } from '@/lib/catalog';
import { type IndustrialServiceItem } from '@/lib/industrial-services-data';

export function ServiceDetailHeader({ title }: { title: string }) {
  return <>
    <a href="/hizmetler" className="service-detail-back"><ArrowLeft size={16} /> Hizmetlerimiz</a>
    <h1 className="service-detail-title">{title}</h1>
  </>;
}

export function ServiceDetailActions({ service, buttonLabel }: { service: IndustrialServiceItem; buttonLabel?: string }) {
  const waHref = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(service.whatsappMessage)}`;
  return (
    <div className="service-detail-actions">
      <a className="cta" href={waHref} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={18} /> {buttonLabel ?? service.ctaButton}
      </a>
      <a className="cta-ghost" href={'tel:' + business.phone}>
        <Phone size={18} /> {business.phoneDisplay}
      </a>
    </div>
  );
}

export default function IndustrialServiceDetail({ service, children, imageAlts, imageCaptions, galleryOnly = false }: {
  service: IndustrialServiceItem;
  children?: React.ReactNode;
  imageAlts?: string[];
  imageCaptions?: Record<string, string>;
  galleryOnly?: boolean;
}) {
  const images = [...(galleryOnly ? [] : [service.image]), ...(service.galleryImages ?? [])].filter(
    (src, index, arr) => Boolean(src) && arr.indexOf(src) === index,
  );
  const isFence = service.slug === 'tel-orgu-ve-panel-cit-sistemleri';

  return (
    <main id="main" className="wrap service-detail-wrap service-detail-layout">
      <ServiceDetailHeader title={service.title} />
      <div className="service-detail-copy">
        {service.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
      </div>
      {service.imageNotice && <p className="service-detail-notice">{service.imageNotice}</p>}
      {images.length > 0 && (
        <div className={`service-detail-gallery service-detail-gallery-${images.length === 5 ? 'five' : galleryOnly && images.length === 4 ? 'four' : 'standard'}`}>
          {images.map((src, idx) => {
            const photo = (
              <div className="service-detail-photo" key={src}>
                <img src={src}
                  alt={imageAlts?.[idx] ?? (idx === 0 && !galleryOnly ? service.imageAlt : `${service.title} uygulama örneği ${idx + 1}`)}
                  loading={idx === 0 ? 'eager' : 'lazy'} />
              </div>
            );
            const caption = imageCaptions?.[src];
            return caption ? (
              <figure className="service-detail-captioned-photo" key={src}>
                {photo}
                <figcaption>{caption}</figcaption>
              </figure>
            ) : photo;
          })}
        </div>
      )}
      {!isFence && <p className="service-detail-notice">Temsili uygulama ve referans görselleri · Merzifon / Amasya — Siparişe ve projeye özel imalat</p>}
      <ServiceDetailActions service={service} buttonLabel={isFence ? service.ctaButton : 'TEKLİF AL'} />
      {children}
    </main>
  );
}
