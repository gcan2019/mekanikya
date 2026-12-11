import { ArrowUpRight, MessageCircle } from 'lucide-react';
import ProductInquiry from './product-inquiry';
import MetalFormingGallery from './metal-forming-gallery';
import ProductCards from './product-cards';
import type { EditableBusiness, EditableProduct } from '@/lib/site-content';
import { getProductPriceInfo } from '@/lib/product-pricing';
import { metalFormingCategory, metalFormingExtras, metalFormingImage } from '@/lib/metal-forming-products';

export default function MetalFormingProduct({
  product,
  business,
  related,
}: {
  product: EditableProduct;
  business: EditableBusiness;
  related: EditableProduct[];
}) {
  const image = metalFormingImage(product.id);
  const extra = metalFormingExtras[product.id];
  const galleryItems =
    extra?.gallery && extra.gallery.length > 0
      ? extra.gallery
      : [{ src: image.src, alt: image.alt, label: '01 · Stüdyo Görünümü', caption: image.caption }];
  const pricing = getProductPriceInfo(product);
  const baseUrl = business.siteUrl || 'https://mekanikya.com.tr';
  const schemaImages = galleryItems.map((g) => (g.src.startsWith('http') ? g.src : `${baseUrl}${g.src}`));
  const orderMessage = pricing.hasPrice
    ? `Merhaba Mekanikya, sitenizden "${product.title}" (${pricing.displayPrice}) için kalıp/ölçü seçimi ve sipariş görüşmek istiyorum.`
    : `Merhaba Mekanikya, sitenizden "${product.title}" için kalıp/ölçü seçimi ve teklif görüşmek istiyorum.`;
  const message = `Merhaba Mekanikya, ${product.title} için özel teklif almak istiyorum. Malzeme / kesit: … Hedef parça biçimi: … Adet: … İl / ilçe: …`;

  const productSchema: Record<string, unknown> = {
    '@type': 'Product',
    name: product.title,
    description: product.description || product.title,
    sku: pricing.sku,
    mpn: pricing.sku,
    brand: {
      '@type': 'Brand',
      name: business.name,
    },
    image: schemaImages,
  };

  if (pricing.hasPrice) {
    productSchema.offers = {
      '@type': 'Offer',
      url: `${baseUrl}${product.href}`,
      priceCurrency: pricing.currency,
      price: pricing.price,
      priceValidUntil: '2027-12-31',
      itemCondition: 'https://schema.org/NewCondition',
      availability: pricing.availabilitySchema,
      seller: {
        '@type': 'Organization',
        name: business.name,
      },
    };
  }

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      productSchema,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Ürünlerimiz', item: `${baseUrl}/urunler` },
          { '@type': 'ListItem', position: 2, name: product.category, item: `${baseUrl}/${metalFormingCategory}` },
          { '@type': 'ListItem', position: 3, name: product.title, item: `${baseUrl}${product.href}` },
        ],
      },
    ],
  };

  return (
    <main id="main" className="metal-forming-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <div className="wrap product-breadcrumb">
        <a href="/">Ana Sayfa</a>
        <span>/</span>
        <a href="/urunler">Ürünlerimiz</a>
        <span>/</span>
        <a href={'/' + metalFormingCategory}>{product.category}</a>
      </div>

      <section className="wrap manufacturer-product">
        <MetalFormingGallery title={product.title} items={galleryItems} />
        <div className="manufacturer-product-copy">
          <p className="overline">MANUEL ŞEKİLLENDİRME · TALEBE GÖRE ÖZEL İMALAT</p>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <ul>
            {product.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          {pricing.hasPrice && (
            <>
              <div
                className="product-pricing-card"
                style={{
                  margin: '18px 0',
                  padding: '14px 16px',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '1.35rem', fontWeight: 700, color: '#0f172a' }}>{pricing.displayPrice}</span>
                  <span style={{ fontSize: '0.85rem', color: '#64748b' }}>(KDV hariç / Kalıp ve kesit ölçüsüne göre netleşir)</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: '14px',
                    marginTop: '8px',
                    fontSize: '0.85rem',
                    color: '#166534',
                    fontWeight: 500,
                    flexWrap: 'wrap',
                  }}
                >
                  <span>✓ {pricing.leadTime}</span>
                  <span>✓ Anlaşmalı nakliye / kargo ile teslim</span>
                </div>
              </div>
              <p className="equipment-note">
                Standart baz gövde başlangıç fiyatıdır; seçilecek kalıp/makara adedi ve malzeme kesitine göre nihai kapsam belirlenir.
              </p>
            </>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '14px' }}>
            <a
              href={'https://wa.me/' + business.whatsapp + '?text=' + encodeURIComponent(orderMessage)}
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
              <MessageCircle size={20} /> WhatsApp ile Sipariş / Kalıp Seçimi
            </a>
            <div className="metal-forming-actions" style={{ marginTop: 0 }}>
              <a className="cta" href="#teklif">
                Özel ölçü ve teklif iste <ArrowUpRight size={18} />
              </a>
              <a
                className="text-link"
                href={'https://wa.me/' + business.whatsapp + '?text=' + encodeURIComponent(message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Fotoğraf / numune paylaş →
              </a>
            </div>
          </div>
        </div>
      </section>

      <nav className="product-section-nav wrap" aria-label="Ürün bölümleri">
        {extra?.specs && <a href="#teknik-ozet">Teknik özellikler</a>}
        <a href="#kullanim">Kullanım alanları</a>
        <a href="#teklif">Teklif talebi</a>
        <a href={'/' + metalFormingCategory}>Diğer makineler</a>
      </nav>

      <section className="wrap equipment-info" id="teknik-ozet">
        {extra?.specs && extra.specs.length > 0 && (
          <>
            <div className="section-head">
              <p className="overline">TEKNİK ÖZELLİKLER</p>
              <h2>Mekanik yapı ve çalışma kapsamı.</h2>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
                gap: '14px',
                marginBottom: '22px',
              }}
            >
              {extra.specs.map((spec) => (
                <div
                  key={spec.label}
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #d8e2ea',
                    padding: '16px 18px',
                    borderRadius: '4px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: '#526977',
                      marginBottom: '6px',
                    }}
                  >
                    {spec.label}
                  </div>
                  <div style={{ fontSize: '15px', lineHeight: 1.6, color: '#122d40', fontWeight: 500 }}>
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="use-cases" id="kullanim">
          <span>Kullanım alanları</span>
          {product.uses.map((use) => (
            <span key={use}>{use}</span>
          ))}
        </div>

        <div className="equipment-note" style={{ marginTop: '18px' }}>
          <p>{product.note}</p>
        </div>
      </section>

      <section className="quote-section wrap" id="teklif">
        <div className="quote-intro">
          <p className="overline">ÖZEL ÖLÇÜ VE TEKLİF TALEBİ</p>
          <h2>Kesit ölçünüzü paylaşın.</h2>
          <p>
            İşleyeceğiniz malzemenin ölçüsünü veya hedef formu yazın; bilmediğiniz teknik alanları boş bırakabilirsiniz.
            Örnek parça fotoğrafını doğrudan WhatsApp görüşmesine ekleyebilirsiniz.
          </p>
        </div>
        <ProductInquiry product={product} />
      </section>

      <section className="wrap equipment-info" style={{ paddingBottom: '65px' }}>
        <div className="section-head">
          <p className="overline">AYNI ÜRÜN AİLESİ</p>
          <h2>Diğer metal şekillendirme makineleri</h2>
        </div>
        <ProductCards items={related} />
      </section>
    </main>
  );
}
