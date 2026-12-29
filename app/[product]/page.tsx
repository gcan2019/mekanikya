import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { additionalProducts } from '@/lib/additional-products';
import { business } from '@/lib/catalog';
import ProductInquiry from '@/components/product-inquiry';
import ProductImage from '@/components/product-image';
import ProfileCartOptions from '@/components/profile-cart-options';
import FactoryProductOptions, { hasFactoryGuide } from '@/components/factory-product-options';
import { hasVerifiedProductImage, verifiedProductGalleries, verifiedProductImages } from '@/lib/verified-product-images';
import MetalFormingGallery from '@/components/metal-forming-gallery';
import WeldingTableSpecs from '@/components/welding-table-specs';
import { getBusinessContent, getProductContent } from '@/lib/site-content';
import { getProductPriceInfo } from '@/lib/product-pricing';
import MetalFormingProduct from '@/components/metal-forming-product';
import { isMetalFormingProduct, metalFormingImage } from '@/lib/metal-forming-products';
import { getCatalogItems } from '@/lib/site-content';
import RollerSupportGuide, { rollerSupportTitle, rollerSupportDescription } from '@/components/roller-support-guide';

type Props = { params: Promise<{ product: string }> };

export function generateStaticParams() {
  return additionalProducts
    .filter((product) => product.status !== 'inactive')
    .map((product) => ({ product: product.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { product: id } = await params;
  const product = await getProductContent(id);
  if (!product) return { title: 'Ürün bulunamadı | Mekanikya' };
  if (product.status === 'inactive') {
    return {
      title: 'Ürün bulunamadı | Mekanikya',
      robots: { index: false, follow: false },
    };
  }
  return {
    title: (id === 'rulolu-destek-sehpasi' ? rollerSupportTitle : product.title) + ' | Mekanikya',
    description: id === 'rulolu-destek-sehpasi' ? rollerSupportDescription : product.description,
    alternates: { canonical: business.siteUrl + product.href },
    ...(isMetalFormingProduct(id)
      ? {
          openGraph: {
            title: product.title,
            description: product.description,
            url: business.siteUrl + product.href,
            type: 'website' as const,
            images: [{ url: business.siteUrl + metalFormingImage(id).src, alt: metalFormingImage(id).alt }],
          },
        }
      : {}),
  };
}

export default async function ProductPage({ params }: Props) {
  const { product: id } = await params;
  const [originalProduct, business] = await Promise.all([getProductContent(id), getBusinessContent()]);
  if (!originalProduct) notFound();
  if (originalProduct.status === 'inactive') notFound();

  if (isMetalFormingProduct(id)) {
    const related = (await getCatalogItems()).filter(item => isMetalFormingProduct(item.id) && item.id !== id);
    return <MetalFormingProduct product={originalProduct} business={business} related={related} />;
  }

  if (id === 'rulolu-destek-sehpasi') return <RollerSupportGuide whatsapp={business.whatsapp} />;

  const hasGuide = hasFactoryGuide(id, originalProduct.options);
  const product = hasGuide
    ? {
        ...originalProduct,
        fields: [
          {
            id: 'preferredLayout',
            label: 'İlgilendiğiniz düzen',
            kind: 'text' as const,
            hint: 'Örneğin bölmeli kasa; kararsızsanız boş bırakabilirsiniz',
          },
          ...originalProduct.fields,
        ],
      }
    : originalProduct;

  const pricing = getProductPriceInfo(product);
  const baseUrl = business.siteUrl || 'https://mekanikya.com.tr';
  const productImageUrl = product.image?.src
    ? (product.image.src.startsWith('http') ? product.image.src : `${baseUrl}${product.image.src.startsWith('/') ? '' : '/'}${product.image.src}`)
    : hasVerifiedProductImage(product.id)
    ? `${baseUrl}${verifiedProductImages[product.id].src.startsWith('/') ? '' : '/'}${verifiedProductImages[product.id].src}`
    : `${baseUrl}/images/${product.id}.png`;

  const productSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description || product.title,
    sku: pricing.sku,
    mpn: pricing.sku,
    brand: {
      '@type': 'Brand',
      name: business.name,
    },
    image: [productImageUrl],
  };

  if (pricing.hasPrice) {
    productSchema.offers = {
      '@type': 'Offer',
      url: `${baseUrl}/${product.id}`,
      priceCurrency: pricing.currency,
      price: product.id === 'kaynak-masasi' ? pricing.price.toFixed(2) : pricing.price,
      priceValidUntil: '2027-12-31',
      itemCondition: 'https://schema.org/NewCondition',
      availability: pricing.availabilitySchema,
      seller: {
        '@type': 'Organization',
        name: business.name,
      },
    };
  }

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
        <span>{product.title}</span>
      </div>

      <section className={'wrap manufacturer-product' + ((!product.imageHidden && Boolean(product.image || hasVerifiedProductImage(product.id))) ? '' : ' manufacturer-product-no-image')}>
        <div>
          {!product.imageHidden && verifiedProductGalleries[product.id]?.length ? (
            <MetalFormingGallery title={product.title} items={verifiedProductGalleries[product.id]} />
          ) : (
            <>
              <ProductImage id={product.id} title={product.title} image={product.image} imageHidden={product.imageHidden} priority />
              {product.gallery && product.gallery.length > 1 && (
                <div className="product-gallery-thumbnails" style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
                  {product.gallery.map((img, idx) => (
                    <div key={idx} style={{ border: '1px solid #d8e1e7', background: '#fff', borderRadius: '4px', padding: '3px', width: '70px', height: '55px', overflow: 'hidden' }} title={img.alt || product.title}>
                      <img src={img.src} alt={img.alt || product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
        <div className="manufacturer-product-copy">
          <p className="overline">{product.category.toLocaleUpperCase('tr-TR')}</p>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <ul>
            {product.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          {pricing.hasPrice && (
            <div className="product-pricing-card" style={{ margin: '18px 0', padding: '14px 16px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '1.35rem', fontWeight: 700, color: '#0f172a' }}>{pricing.displayPrice}</span>
                {id !== 'kaynak-masasi' && (
                  <span style={{ fontSize: '0.85rem', color: '#64748b' }}>(KDV hariç / İhtiyaca göre netleşir)</span>
                )}
              </div>
              {id === 'kaynak-masasi' && (
                <div style={{ fontSize: '0.88rem', color: '#475569', marginTop: '4px' }}>
                  ₺68.500 + KDV · Tam Donanımlı İş İstasyonu · Nakliye adet ve il/ilçeye göre netleşir
                </div>
              )}
              <div style={{ display: 'flex', gap: '14px', marginTop: '8px', fontSize: '0.85rem', color: '#166534', fontWeight: 500, flexWrap: 'wrap' }}>
                <span>✓ {pricing.leadTime}</span>
                <span>✓ Anlaşmalı kargo ile adrese teslim</span>
              </div>
            </div>
          )}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <a
              href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(
                id === 'kaynak-masasi'
                  ? `Merhaba Mekanikya, "${product.title}" (${pricing.displayPrice}) için teklif ve nakliye bilgisi almak istiyorum.\nAdet:\nSevkiyat ili / ilçesi:\nFarklı tabla ölçüsü / delik düzeni talebi:`
                  : pricing.hasPrice
                  ? `Merhaba Mekanikya, sitenizden "${product.title}" (${pricing.displayPrice}) hakkında doğrudan sipariş vermek / satın almak istiyorum.`
                  : `Merhaba Mekanikya, sitenizden "${product.title}" hakkında teknik bilgi ve teklif almak istiyorum.`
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
                transition: 'background 0.2s',
              }}
            >
              <MessageCircle size={20} /> {id.startsWith('end-') || !pricing.hasPrice ? 'WhatsApp ile Teklif Al' : 'WhatsApp ile Hemen Sipariş Ver'}
            </a>
            <a className="cta" href="#teklif" style={{ margin: 0, textAlign: 'center', justifyContent: 'center' }}>
              Teknik Özelleştirme / Teklif Al <ArrowUpRight size={20} />
            </a>
          </div>
          <a className="product-phone" href={'tel:' + business.phone} style={{ marginTop: '12px' }}>
            Hızlı Bilgi Hattı: {business.phoneDisplay}
          </a>
        </div>
      </section>

      <nav className="product-section-nav wrap" aria-label="Ürün bölümleri">
        {id === 'kaynak-masasi' && <a href="#teknik-ozellikler">Teknik özellikler</a>}
        {id === 'kaynak-masasi' && <a href="#dahil-donanimlar">Dahil donanımlar</a>}
        {(id === 'profil-tasima-arabasi' || hasGuide) && <a href="#modeller">Düzen seçenekleri</a>}
        <a href="#kullanim">Kullanım alanları</a>
        <a href="#teklif">Teklif talebi</a>
      </nav>

      {id === 'kaynak-masasi' && <WeldingTableSpecs />}
      {id === 'profil-tasima-arabasi' && (!originalProduct.options || originalProduct.options.length === 0) && <ProfileCartOptions />}
      <FactoryProductOptions id={id} customOptions={originalProduct.options} />

      <section className="equipment-info wrap" id="kullanim">
        <div className="use-cases">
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
          <h2>
            Ölçülerinizi paylaşın,
            <br />
            <span>birlikte netleştirelim.</span>
          </h2>
          <p>
            {product.title} talebiniz için bildiğiniz ölçüleri yazın; bilmediğiniz alanları boş bırakabilirsiniz. Mevcut
            ekipman veya çalışma alanı fotoğrafını doğrudan WhatsApp üzerinden paylaşabilirsiniz.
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
        <ProductInquiry product={product} />
      </section>
    </main>
  );
}
