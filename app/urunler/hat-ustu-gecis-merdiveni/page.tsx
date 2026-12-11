import type { Metadata } from 'next';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { business } from '@/lib/catalog';
import { e003InquiryProduct, e003PageInfo, e003StandardParts } from '@/lib/e003-crossover-data';
import E001StandardParts from '@/components/e001-standard-parts';
import ProductInquiry from '@/components/product-inquiry';

export const metadata: Metadata = {
  title: e003PageInfo.metaTitle,
  description: e003PageInfo.metaDescription,
  alternates: { canonical: business.siteUrl + e003PageInfo.slug },
  openGraph: {
    title: e003PageInfo.title,
    description: e003PageInfo.metaDescription,
    url: business.siteUrl + e003PageInfo.slug,
    type: 'website',
    images: [
      {
        url: business.siteUrl + e003PageInfo.heroImage,
        alt: e003PageInfo.heroImageAlt,
      },
    ],
  },
};

export default function CrossoverStairsPage() {
  const baseUrl = business.siteUrl || 'https://mekanikya.com.tr';

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: e003PageInfo.title,
    description: e003PageInfo.metaDescription,
    sku: 'MEKANIKYA-E003',
    mpn: 'E003',
    brand: {
      '@type': 'Brand',
      name: business.name,
    },
    image: [`${baseUrl}${e003PageInfo.heroImage}`],
  };

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className="wrap product-breadcrumb">
        <a href="/">Ana Sayfa</a>
        <span>/</span>
        <a href="/urunler">Ürünlerimiz</a>
        <span>/</span>
        <span>{e003PageInfo.title}</span>
      </div>

      <section className="wrap manufacturer-product">
        <div>
          <figure style={{ margin: 0, background: '#ffffff', border: '1px solid #d0dbe3', borderRadius: '8px', padding: '12px' }}>
            <img
              src={e003PageInfo.heroImage}
              alt={e003PageInfo.heroImageAlt}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </figure>
        </div>

        <div className="manufacturer-product-copy">
          <p className="overline">{e003PageInfo.overline}</p>
          <h1>{e003PageInfo.title}</h1>
          <p>{e003PageInfo.description}</p>
          <ul>
            {e003PageInfo.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>

          <div
            style={{
              margin: '18px 0',
              padding: '14px 16px',
              background: '#edf2f6',
              border: '1px solid #d0dbe3',
              borderRadius: '8px',
              fontSize: '0.88rem',
              color: '#122d40',
              lineHeight: 1.5,
            }}
          >
            <strong>Siparişe ve Hat Ölçülerine Özel İmalat:</strong> E003 hat üstü geçiş merdiveni konveyör veya boru
            hattı açıklığınıza göre projelendirilir. Komple köprü merdiven veya parça listesindeki standart kalemler
            için teklif isteyebilirsiniz.
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <a
              href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
                'Merhaba Mekanikya, E003 Hat Üstü Geçiş Merdiveni için hat ölçülerime özel proje / teklif talebinde bulunmak istiyorum.',
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                background: '#16a34a',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: '1rem',
                padding: '13px 20px',
                borderRadius: '8px',
                textDecoration: 'none',
                boxShadow: '0 2px 4px rgba(22, 163, 74, 0.25)',
              }}
            >
              <MessageCircle size={20} /> WhatsApp ile Teklif İsteyin
            </a>
            <a className="cta" href="#teklif" style={{ margin: 0, textAlign: 'center', justifyContent: 'center' }}>
              Hat Ölçüsü Paylaşın / Teklif Formu <ArrowUpRight size={20} />
            </a>
          </div>

          <a className="product-phone" href={'tel:' + business.phone} style={{ marginTop: '12px' }}>
            Hızlı Bilgi Hattı: {business.phoneDisplay}
          </a>
        </div>
      </section>

      <nav className="product-section-nav wrap" aria-label="Ürün bölümleri">
        <a href="#teknik-ozellikler">Teknik özellikler</a>
        <a href="#parca-listesi">Standart parça listesi</a>
        <a href="#kullanim">Kullanım alanları</a>
        <a href="#teklif">Teklif talebi</a>
      </nav>

      <section className="wrap" id="teknik-ozellikler" style={{ marginTop: '36px' }}>
        <p className="overline">ÖRNEK KONFİGÜRASYON ÖZETİ</p>
        <h2 style={{ fontSize: 'clamp(1.3rem, 2vw, 1.7rem)', color: '#122d40', margin: '6px 0 16px' }}>
          Teknik özellikler (MEKANİKYA E003)
        </h2>
        <div style={{ background: '#ffffff', border: '1px solid #d0dbe3', borderRadius: '8px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.92rem' }}>
            <tbody>
              {e003PageInfo.specs.map(([label, value]) => (
                <tr key={label} style={{ borderBottom: '1px solid #edf2f6' }}>
                  <th style={{ padding: '12px 16px', textAlign: 'left', color: '#526977', width: '38%', fontWeight: 600 }}>
                    {label}
                  </th>
                  <td style={{ padding: '12px 16px', color: '#122d40', fontWeight: 500 }}>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <E001StandardParts
        productCode={e003PageInfo.code}
        productName="Hat Üstü Geçiş Merdiveni"
        technicalTitle={e003PageInfo.technicalTitle}
        technicalImage={e003PageInfo.technicalImage}
        technicalImageAlt={e003PageInfo.technicalImageAlt}
        calloutNote={e003PageInfo.calloutNote}
        parts={e003StandardParts}
      />

      <section className="equipment-info wrap" id="kullanim">
        <div className="use-cases">
          <span>Kullanım alanları</span>
          {e003PageInfo.uses.map((use) => (
            <span key={use}>{use}</span>
          ))}
        </div>
        <div className="equipment-note" style={{ marginTop: '18px' }}>
          <p>{e003PageInfo.note}</p>
        </div>
      </section>

      <section className="quote-section wrap" id="teklif">
        <div className="quote-intro">
          <p className="overline">ÖZEL ÖLÇÜ VE TEKLİF TALEBİ</p>
          <h2>
            Ölçülerinizi paylaşın,
            <br />
            <span>birlikte netleştirelim.</span>
          </h2>
          <p>
            Komple hat üstü geçiş merdiveni, farklı geçiş açıklığına sahip köprü platformu veya standart parça talebiniz
            için bildiğiniz ölçüleri yazın; bilmediğiniz alanları boş bırakabilirsiniz.
          </p>
          <a
            className="contact"
            href={'https://wa.me/' + business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle />
            <div>
              <small>Doğrudan WhatsApp</small>
              <strong>{business.phoneDisplay}</strong>
            </div>
            <ArrowUpRight />
          </a>
        </div>
        <ProductInquiry product={e003InquiryProduct} />
      </section>
    </main>
  );
}
