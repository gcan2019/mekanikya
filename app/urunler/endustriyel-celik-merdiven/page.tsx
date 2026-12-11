import type { Metadata } from 'next';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { business } from '@/lib/catalog';
import { e001InquiryProduct, e001PageInfo, e001StandardParts } from '@/lib/e001-stair-data';
import E001StandardParts from '@/components/e001-standard-parts';
import ProductInquiry from '@/components/product-inquiry';

export const metadata: Metadata = {
  title: e001PageInfo.metaTitle,
  description: e001PageInfo.metaDescription,
  alternates: { canonical: business.siteUrl + e001PageInfo.slug },
  openGraph: {
    title: e001PageInfo.title,
    description: e001PageInfo.metaDescription,
    url: business.siteUrl + e001PageInfo.slug,
    type: 'website',
    images: [
      {
        url: business.siteUrl + e001PageInfo.heroImage,
        alt: e001PageInfo.heroImageAlt,
      },
    ],
  },
};

export default function IndustrialSteelStairPage() {
  const baseUrl = business.siteUrl || 'https://mekanikya.com.tr';

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: e001PageInfo.title,
    description: e001PageInfo.metaDescription,
    sku: 'MEKANIKYA-E001',
    mpn: 'E001',
    brand: {
      '@type': 'Brand',
      name: business.name,
    },
    image: [`${baseUrl}${e001PageInfo.heroImage}`],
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
        <span>{e001PageInfo.title}</span>
      </div>

      <section className="wrap manufacturer-product">
        <div>
          <figure style={{ margin: 0, background: '#ffffff', border: '1px solid #d0dbe3', borderRadius: '8px', padding: '12px' }}>
            <img
              src={e001PageInfo.heroImage}
              alt={e001PageInfo.heroImageAlt}
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </figure>
        </div>

        <div className="manufacturer-product-copy">
          <p className="overline">{e001PageInfo.overline}</p>
          <h1>{e001PageInfo.title}</h1>
          <p>{e001PageInfo.description}</p>
          <ul>
            {e001PageInfo.details.map((detail) => (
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
            <strong>Siparişe ve Projeye Özel İmalat:</strong> E001 sabit bakım platformu müşteri saha ölçülerine göre
            özel olarak projelendirilir. Komple platform veya parça listesindeki standart kalemler için teklif
            isteyebilirsiniz.
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <a
              href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
                'Merhaba Mekanikya, E001 Endüstriyel Çelik Merdiven ve Sabit Bakım Platformu için ölçüye özel proje / teklif talebinde bulunmak istiyorum.',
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
              Ölçü Paylaşın / Teklif Formu <ArrowUpRight size={20} />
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
          Teknik özellikler (MEKANİKYA E001)
        </h2>
        <div style={{ background: '#ffffff', border: '1px solid #d0dbe3', borderRadius: '8px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.92rem' }}>
            <tbody>
              {e001PageInfo.specs.map(([label, value]) => (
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
        productCode={e001PageInfo.code}
        productName="Endüstriyel Çelik Merdiven"
        technicalTitle={e001PageInfo.technicalTitle}
        technicalImage={e001PageInfo.technicalImage}
        technicalImageAlt={e001PageInfo.technicalImageAlt}
        calloutNote={e001PageInfo.calloutNote}
        parts={e001StandardParts}
      />

      <section className="equipment-info wrap" id="kullanim">
        <div className="use-cases">
          <span>Kullanım alanları</span>
          {e001PageInfo.uses.map((use) => (
            <span key={use}>{use}</span>
          ))}
        </div>
        <div className="equipment-note" style={{ marginTop: '18px' }}>
          <p>{e001PageInfo.note}</p>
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
            Komple sabit platform, sahaya özel merdiven projesi veya standart parça talebiniz için bildiğiniz ölçüleri
            yazın; bilmediğiniz alanları boş bırakabilirsiniz.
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
        <ProductInquiry product={e001InquiryProduct} />
      </section>
    </main>
  );
}
