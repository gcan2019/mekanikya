import type { Metadata } from 'next';
import { MessageCircle, Phone, ShieldCheck, Wrench } from 'lucide-react';
import { business } from '@/lib/catalog';
import { getActiveIndustrialServices, industrialServicesOverview } from '@/lib/industrial-services-data';

export const metadata: Metadata = {
  alternates: { canonical: business.siteUrl + '/hizmetler' },
  title: { absolute: industrialServicesOverview.metaTitle },
  description: industrialServicesOverview.metaDescription,
};

export default function ServicesPage() {
  const baseUrl = business.siteUrl || 'https://mekanikya.com.tr';
  const waHref = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
    industrialServicesOverview.whatsappMessage,
  )}`;

  const orderedServices = getActiveIndustrialServices();

  const servicesSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': `${baseUrl}/#organization`,
        name: business.name,
        telephone: business.phone,
        url: baseUrl,
        address: {
          '@type': 'PostalAddress',
          streetAddress: business.address,
          addressLocality: 'Merzifon',
          addressRegion: 'Amasya',
          postalCode: '05300',
          addressCountry: 'TR',
        },
      },
      ...orderedServices.map((srv) => ({
        '@type': 'Service',
        name: srv.title,
        serviceType: srv.slug === 'ev-ve-is-yeri-tadilati' ? 'Tadilat organizasyonu ve yerinde iş takibi' : 'Metal Doğrama ve Endüstriyel İmalat Hizmeti',
        description: srv.cardSummary,
        url: `${baseUrl}${srv.href}`,
        provider: {
          '@id': `${baseUrl}/#organization`,
        },
      })),
    ],
  };

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />

      <style>{`
        .services-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 22px;
        }
        @media (max-width: 560px) {
          .services-hero-actions {
            flex-direction: column;
          }
          .services-hero-actions a {
            width: 100%;
          }
        }
        .services-photo-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 38px 28px;
        }
        @media (max-width: 1024px) {
          .services-photo-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 32px 22px;
          }
        }
        @media (max-width: 560px) {
          .services-photo-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
        }
        .service-photo-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          text-decoration: none;
          color: inherit;
          height: 100%;
          cursor: pointer;
          transition: transform 0.2s ease;
        }
        .service-photo-card:hover {
          transform: translateY(-3px);
        }
        .service-photo-card:hover .service-photo-img {
          transform: scale(1.03);
        }
        .service-photo-frame {
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #f4f6f8;
          border: 1px solid #e2e8f0;
          margin-bottom: 14px;
        }
        .service-photo-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.3s ease;
        }
        .service-photo-title {
          margin: 0 0 8px;
          font-size: 18px;
          font-weight: 700;
          line-height: 1.3;
          color: #214e73;
        }
        .service-photo-summary {
          margin: 0 0 12px;
          font-size: 14px;
          line-height: 1.55;
          color: #475569;
          max-width: 360px;
          flex-grow: 1;
        }
        .service-photo-link {
          display: inline-block;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #b8841e;
          text-decoration: underline;
          text-underline-offset: 4px;
          text-decoration-thickness: 1.5px;
        }
        .services-trust-strip {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          flex-wrap: wrap;
          background: #f4f7f9;
          border: 1px solid #d7e1e8;
          border-left: 4px solid #122d40;
          padding: 20px 24px;
          margin-bottom: 40px;
        }
        .services-trust-copy {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          max-width: 720px;
        }
        .services-trust-icon {
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          background: #122d40;
          color: #ffffff;
          border-radius: 4px;
          margin-top: 2px;
        }
        .services-trust-title {
          margin: 0 0 4px;
          font-size: 17px;
          font-weight: 700;
          line-height: 1.35;
          color: #122d40;
        }
        .services-trust-text {
          margin: 0;
          font-size: 14px;
          line-height: 1.55;
          color: #475569;
        }
        .services-trust-cta {
          font-size: 14px;
          font-weight: 700;
          color: #166c38;
          text-decoration: underline;
          text-underline-offset: 4px;
          white-space: nowrap;
        }
        .service-typographic-card {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 18px;
          background: linear-gradient(145deg, #122d40 0%, #1d425c 100%);
          color: #ffffff;
          text-align: center;
        }
        .service-typographic-card strong {
          font-size: 15px;
          font-weight: 700;
          line-height: 1.3;
          letter-spacing: -0.01em;
        }
        .service-typographic-card span {
          font-size: 12px;
          line-height: 1.4;
          color: #cbd5e1;
        }
      `}</style>

      <section className="page-banner">
        <div className="wrap">
          <p className="overline">ANA SAYFA / HİZMETLERİMİZ</p>
          <h1>{industrialServicesOverview.title}</h1>
          <div style={{ maxWidth: '780px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {industrialServicesOverview.introParagraphs.map((paragraph, idx) => (
              <p key={idx} style={{ margin: 0 }}>
                {paragraph}
              </p>
            ))}
          </div>
          <div className="services-hero-actions">
            <a className="cta-whatsapp" href={waHref} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} />
              WhatsApp&apos;tan Fotoğraf Gönder
            </a>
            <a className="cta-secondary" href={'tel:' + business.phone}>
              <Phone size={18} />
              {business.phoneDisplay} Ara
            </a>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#ffffff', paddingTop: '44px', paddingBottom: '64px' }}>
        <div className="wrap">
          <div className="services-trust-strip" role="region" aria-label="Çalışma modelimiz">
            <div className="services-trust-copy">
              <div className="services-trust-icon" aria-hidden="true">
                <ShieldCheck size={22} />
              </div>
              <div>
                <p className="services-trust-title">Makine mühendisi kontrolünde usta organizasyonu ve yerinde iş takibi.</p>
                <p className="services-trust-text">
                  İşin kapsamına göre uzman ustayı sahaya yönlendiriyor; ölçülendirme, uygulama kontrolü ve teslimatı tek muhatap olarak Mekanikya takip ediyor.
                </p>
              </div>
            </div>
            <a className="services-trust-cta" href={waHref} target="_blank" rel="noopener noreferrer">
              Fotoğraf ve konum gönder →
            </a>
          </div>

          <div className="services-photo-grid">
            {orderedServices.map((service) => (
              <a key={service.slug} href={service.href} className="service-photo-card">
                <div className="service-photo-frame">
                  {service.imagePlaceholders?.[0] ? (
                    <div style={{ display: 'grid', placeItems: 'center', height: '100%', padding: 12, color: '#475569', fontWeight: 600 }}>
                      {service.imagePlaceholders[0]}
                    </div>
                  ) : !service.image || service.slug === 'bakim-onarim' ? (
                    <div className="service-typographic-card" aria-hidden="true">
                      <Wrench size={28} strokeWidth={1.8} />
                      <strong>Mühendis Kontrolünde</strong>
                      <span>Yerinde Tamirat &amp; Bakım</span>
                    </div>
                  ) : <img
                    src={service.slug === 'demir-kapi-ve-korkuluk-sistemleri' ? '/images/demir-kapi/saha-fotografi.webp' : service.image}
                    alt={service.slug === 'demir-kapi-ve-korkuluk-sistemleri' ? 'Yeşil çim çit kaplamalı metal bahçe kapısı, saha fotoğrafı' : service.imageAlt}
                    className="service-photo-img"
                    style={service.slug === 'demir-kapi-ve-korkuluk-sistemleri' ? { objectPosition: '50% 75%' } : undefined}
                    loading="lazy"
                  />}
                </div>
                <h2 className="service-photo-title">{service.title}</h2>
                <p className="service-photo-summary">{service.cardSummary}</p>
                <span className="service-photo-link">{industrialServicesOverview.cardLinkLabel}</span>
              </a>
            ))}
          </div>

          <div className="cta-band" style={{ marginTop: '60px' }}>
            <div style={{ maxWidth: '640px' }}>
              <h2 style={{ margin: '0 0 8px' }}>{industrialServicesOverview.ctaTitle}</h2>
              <p style={{ margin: 0 }}>{industrialServicesOverview.ctaText}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <a className="cta" href={waHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} />
                {industrialServicesOverview.ctaButton}
              </a>
              <a className="cta-ghost" href={'tel:' + business.phone}>
                <Phone size={18} />
                {business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
