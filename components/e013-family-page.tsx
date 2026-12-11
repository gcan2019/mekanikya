import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { business } from '@/lib/catalog';
import type { InquiryProduct } from '@/lib/additional-products';
import {
  E013HeroWithProjectNotes,
  E013SizeAndQuoteSelector,
  type E013ProjectNote,
  type E013SizeOption,
} from '@/components/e013-interactive-workbench';
import E001StandardParts, { type StandardPartItem } from '@/components/e001-standard-parts';
import SimilarProductsStrip, { type SimilarProductCard } from '@/components/similar-products-strip';
import ProductInquiry from '@/components/product-inquiry';
import {
  applyFxToSimilarProducts,
  applyFxToSizeOptions,
  computeMisumiTryPrice,
  formatTry,
  getWeeklyMisumiFxRates,
  MISUMI_PRICE_SCHEDULES,
} from '@/lib/misumi-fx-pricing';

export interface E013FamilyPageInfo {
  id: string;
  code: string;
  sku: string;
  mpn: string;
  slug: string;
  overline: string;
  title: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  heroImage: string;
  heroImageAlt: string;
  technicalTitle: string;
  technicalImage: string;
  technicalImageAlt: string;
  calloutNote: string;
  basePrice: number;
  leadTime: string;
  details: string[];
  specs: string[][];
  uses: string[];
  note: string;
  quoteIntro: string;
}

interface Props {
  pageInfo: E013FamilyPageInfo;
  projectNotes: E013ProjectNote[];
  sizeOptions: E013SizeOption[];
  standardParts: StandardPartItem[];
  inquiryProduct: InquiryProduct;
  similarProducts: SimilarProductCard[];
}

export default async function E013FamilyPage({
  pageInfo,
  projectNotes,
  sizeOptions,
  standardParts,
  inquiryProduct,
  similarProducts,
}: Props) {
  const baseUrl = business.siteUrl || 'https://mekanikya.com.tr';
  const usesFx = pageInfo.id in MISUMI_PRICE_SCHEDULES;
  const fx = await getWeeklyMisumiFxRates();
  const liveBasePrice = usesFx ? computeMisumiTryPrice(pageInfo.id, fx.rates, 0) : pageInfo.basePrice;
  const liveSizeOptions = usesFx ? applyFxToSizeOptions(pageInfo.id, sizeOptions, fx.rates) : sizeOptions;
  const liveSimilarProducts = applyFxToSimilarProducts(similarProducts, fx.rates);
  const liveSpecs = pageInfo.specs.map(([label, value]) =>
    label === 'Başlangıç Fiyatı' && usesFx
      ? [label, `${formatTry(liveBasePrice)} (KDV hariç / haftalık kur güncellemesi: ${fx.formattedDate})`]
      : [label, value],
  );

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: pageInfo.title,
    description: pageInfo.metaDescription,
    sku: pageInfo.sku,
    mpn: pageInfo.mpn,
    brand: {
      '@type': 'Brand',
      name: business.name,
    },
    image: [`${baseUrl}${pageInfo.heroImage}`],
    offers: {
      '@type': 'Offer',
      url: `${baseUrl}${pageInfo.slug}`,
      priceCurrency: 'TRY',
      price: liveBasePrice,
      priceValidUntil: '2027-12-31',
      itemCondition: 'https://schema.org/NewCondition',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: business.name,
      },
    },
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
        <span>{pageInfo.title}</span>
      </div>

      <section className="wrap manufacturer-product" style={{ alignItems: 'start' }}>
        <div>
          <E013HeroWithProjectNotes
            image={pageInfo.heroImage}
            imageAlt={pageInfo.heroImageAlt}
            notes={projectNotes}
          />
        </div>

        <div className="manufacturer-product-copy">
          <p className="overline">{pageInfo.overline}</p>
          <h1>{pageInfo.title}</h1>
          <p>{pageInfo.description}</p>
          <ul>
            {pageInfo.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>

          <E013SizeAndQuoteSelector
            productLabel={pageInfo.shortName}
            sizeOptions={liveSizeOptions}
            defaultCode={liveSizeOptions[0]?.code}
            leadTime={pageInfo.leadTime}
            fxUpdatedDate={usesFx ? fx.formattedDate : undefined}
            whatsapp={business.whatsapp}
            phone={business.phone}
            phoneDisplay={business.phoneDisplay}
          />
        </div>
      </section>

      <nav className="product-section-nav wrap" aria-label="Ürün bölümleri">
        <a href="#teknik-ozellikler">Teknik özellikler</a>
        <a href="#parca-listesi">Standart parça listesi</a>
        <a href="#benzer-urunler">Benzer ürünler</a>
        <a href="#kullanim">Kullanım alanları</a>
        <a href="#teklif">Teklif talebi</a>
      </nav>

      <section className="wrap" id="teknik-ozellikler" style={{ marginTop: '36px' }}>
        <p className="overline">REFERANS KONFİGÜRASYON ÖZETİ</p>
        <h2 style={{ fontSize: 'clamp(1.3rem, 2vw, 1.7rem)', color: '#122d40', margin: '6px 0 16px' }}>
          Teknik özellikler (MEKANİKYA {pageInfo.code})
        </h2>
        <div style={{ background: '#ffffff', border: '1px solid #d0dbe3', borderRadius: '8px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.92rem' }}>
            <tbody>
              {liveSpecs.map(([label, value]) => (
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
        productCode={pageInfo.code}
        productName={pageInfo.shortName}
        technicalTitle={pageInfo.technicalTitle}
        technicalImage={pageInfo.technicalImage}
        technicalImageAlt={pageInfo.technicalImageAlt}
        calloutNote={pageInfo.calloutNote}
        parts={standardParts}
      />

      <SimilarProductsStrip currentId={pageInfo.id} items={liveSimilarProducts} />

      <section className="equipment-info wrap" id="kullanim">
        <div className="use-cases">
          <span>Kullanım alanları</span>
          {pageInfo.uses.map((use) => (
            <span key={use}>{use}</span>
          ))}
        </div>
        <div className="equipment-note" style={{ marginTop: '18px' }}>
          <p>{pageInfo.note}</p>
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
          <p>{pageInfo.quoteIntro}</p>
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
        <ProductInquiry product={inquiryProduct} />
      </section>
    </main>
  );
}
