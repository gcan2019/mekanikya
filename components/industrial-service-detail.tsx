import { ArrowLeft, MessageCircle, Phone } from 'lucide-react';
import { business } from '@/lib/catalog';
import { type IndustrialServiceItem } from '@/lib/industrial-services-data';

export default function IndustrialServiceDetail({ service, children }: { service: IndustrialServiceItem; children?: React.ReactNode }) {
  const waHref = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(service.whatsappMessage)}`;

  const allImages = [service.image, ...(service.galleryImages ?? [])].filter(
    (src, index, arr) => Boolean(src) && arr.indexOf(src) === index,
  );

  const topImages = allImages.slice(0, 3);
  const bottomImages = allImages.slice(3, 5);

  return (
    <main id="main" style={{ background: '#ffffff', minHeight: '70vh' }}>
      <style>{`
        .service-detail-wrap {
          max-width: 1120px;
          margin: 0 auto;
          padding: 36px 24px 72px;
        }
        .service-detail-back {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
          color: #64748b;
          text-decoration: none;
          margin-bottom: 14px;
        }
        .service-detail-back:hover {
          color: #1e293b;
        }
        .service-detail-title {
          margin: 0 0 28px;
          font-size: clamp(28px, 3.6vw, 40px);
          font-weight: 600;
          color: #2b2f33;
          letter-spacing: -0.02em;
        }
        .service-top-collage {
          display: grid;
          grid-template-columns: 1fr 1fr 2fr;
          gap: 18px;
          margin-bottom: 48px;
        }
        .service-top-collage-2 {
          display: grid;
          grid-template-columns: 1fr 1.6fr;
          gap: 18px;
          margin-bottom: 48px;
        }
        .service-collage-card {
          background: #f8fafc;
          overflow: hidden;
          box-shadow: 0 8px 22px rgba(15, 23, 42, 0.1);
          aspect-ratio: 4 / 3;
        }
        .service-collage-card-wide {
          background: #f8fafc;
          overflow: hidden;
          box-shadow: 0 8px 22px rgba(15, 23, 42, 0.1);
          aspect-ratio: 16 / 9;
        }
        .service-collage-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .service-bottom-split {
          display: grid;
          grid-template-columns: 1.05fr 1fr;
          gap: 44px;
          align-items: center;
        }
        .service-bottom-photos {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          align-items: start;
        }
        .service-bottom-photo-box {
          background: #f8fafc;
          overflow: hidden;
          box-shadow: 0 10px 26px rgba(15, 23, 42, 0.14);
          aspect-ratio: 3 / 4;
        }
        .service-bottom-photo-box.offset {
          margin-top: 28px;
        }
        @media (max-width: 900px) {
          .service-top-collage,
          .service-top-collage-2 {
            grid-template-columns: 1fr;
          }
          .service-collage-card,
          .service-collage-card-wide {
            aspect-ratio: 16 / 10;
          }
          .service-bottom-split {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .service-bottom-photo-box.offset {
            margin-top: 0;
          }
        }
      `}</style>

      <div className="service-detail-wrap">
        <a href="/hizmetler" className="service-detail-back">
          <ArrowLeft size={14} /> Hizmetlerimiz
        </a>

        <h1 className="service-detail-title">{service.title}</h1>
        {service.imageNotice && <p>{service.imageNotice}</p>}

        {/* Üst Fotoğraf Şeridi (Solda 2 + Sağda 1 Geniş) */}
        {topImages.length >= 3 ? (
          <div className="service-top-collage">
            <div className="service-collage-card">
              <img src={topImages[0]} alt={service.imageAlt} className="service-collage-img" />
            </div>
            <div className="service-collage-card">
              <img
                src={topImages[1]}
                alt={`${service.title} uygulama örneği 2`}
                className="service-collage-img"
              />
            </div>
            <div className="service-collage-card-wide">
              <img
                src={topImages[2]}
                alt={`${service.title} uygulama örneği 3`}
                className="service-collage-img"
              />
            </div>
          </div>
        ) : topImages.length === 2 ? (
          <div className="service-top-collage-2">
            <div className="service-collage-card">
              <img src={topImages[0]} alt={service.imageAlt} className="service-collage-img" />
            </div>
            <div className="service-collage-card-wide">
              <img
                src={topImages[1]}
                alt={`${service.title} uygulama örneği 2`}
                className="service-collage-img"
              />
            </div>
          </div>
        ) : (
          <div style={{ marginBottom: '44px', maxWidth: '720px' }}>
            <div className="service-collage-card-wide">
              <img src={topImages[0]} alt={service.imageAlt} className="service-collage-img" />
            </div>
          </div>
        )}

        {/* Alt Bölüm: Solda 2 Kolaj Fotoğraf + Sağda Sade Açıklama Metni ve Teklif Al */}
        <div className={bottomImages.length > 0 ? 'service-bottom-split' : undefined}>
          {bottomImages.length > 0 ? (
            <div
              className="service-bottom-photos"
              style={bottomImages.length === 1 ? { gridTemplateColumns: '1fr' } : undefined}
            >
              {bottomImages.map((imgSrc, idx) => (
                <div
                  key={imgSrc + idx}
                  className={`service-bottom-photo-box${idx === 1 ? ' offset' : ''}`}
                >
                  <img
                    src={imgSrc}
                    alt={`${service.title} detay görünüm ${idx + 4}`}
                    className="service-collage-img"
                  />
                </div>
              ))}
            </div>
          ) : null}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {service.paragraphs.map((p, idx) => (
              <p
                key={idx}
                style={{
                  margin: 0,
                  fontSize: '15.5px',
                  lineHeight: 1.75,
                  color: '#374151',
                }}
              >
                {p}
              </p>
            ))}

            {service.slug !== 'tel-orgu-ve-panel-cit-sistemleri' && (<p
              style={{
                margin: '6px 0 0',
                fontSize: '13.5px',
                fontWeight: 600,
                color: '#64748b',
              }}
            >
              Temsili uygulama ve referans görselleri · Merzifon / Amasya — Siparişe ve projeye özel imalat
            </p>)}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
              <a className="cta" href={waHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} />
                {service.slug === 'tel-orgu-ve-panel-cit-sistemleri' ? service.ctaButton : 'TEKLİF AL'}
              </a>
              <a className="cta-ghost" href={'tel:' + business.phone}>
                <Phone size={18} />
                {business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
        {children}
      </div>
    </main>
  );
}
