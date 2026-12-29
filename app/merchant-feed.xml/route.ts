import { getCatalogItems, getBusinessContent } from '@/lib/site-content';
import { getProductPriceInfo } from '@/lib/product-pricing';
import { isMetalFormingProduct, metalFormingExtras, metalFormingImage } from '@/lib/metal-forming-products';
import { verifiedProductImages, verifiedProductGalleries, hasVerifiedProductImage } from '@/lib/verified-product-images';
import { computeMisumiTryPrice, getWeeklyMisumiFxRates, MISUMI_PRICE_SCHEDULES } from '@/lib/misumi-fx-pricing';
import {
  e013PageInfo,
  e013WheeledPageInfo,
} from '@/lib/e013-workbench-data';
import { e012PageInfo } from '@/lib/e012-crate-data';

function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const [products, business, fx] = await Promise.all([
    getCatalogItems(),
    getBusinessContent(),
    getWeeklyMisumiFxRates(),
  ]);

  const baseUrl = business.siteUrl || 'https://mekanikya.com.tr';

  const e013Pages = [
    e013PageInfo,
    e013WheeledPageInfo,
    e012PageInfo,
  ];
  const e013Ids = new Set(e013Pages.map((p) => p.id));

  const catalogItemsXml = products
    // İnceleme aşamasındaki sehpa, telif kontrolü bekleyen üçüncü taraf referans görselli pleyt, fiyatı kaldırılmış ürünler ve E013 ailesi (aşağıda haftalık kurla eklenir) hariç tutulur.
    .filter(
      (product) =>
        product.status !== 'inactive' &&
        product.id !== 'rulolu-destek-sehpasi' &&
        product.id !== 'delikli-kaynak-pleyti' &&
        !e013Ids.has(product.id) &&
        !(product.id in MISUMI_PRICE_SCHEDULES) &&
        getProductPriceInfo(product).hasPrice
    )
    .map((product) => {
      const pricing = getProductPriceInfo(product);
      const link = `${baseUrl}/${product.id}`;
      
      let imagePath = product.image?.src;
      if (!imagePath && isMetalFormingProduct(product.id)) {
        imagePath = metalFormingImage(product.id).src;
      }
      if (!imagePath && hasVerifiedProductImage(product.id)) {
        imagePath = verifiedProductImages[product.id].src;
      }
      if (!imagePath) {
        imagePath = `/images/${product.id}.png`;
      }

      const fullSrc = imagePath.startsWith('http')
        ? imagePath
        : `${baseUrl}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`;
      const imageUrl = fullSrc.includes('?') ? `${fullSrc}&v=mekanikya-3` : `${fullSrc}?v=mekanikya-3`;
      const googleCategory =
        product.id === 'kaynak-masasi'
          ? '3919'
          : isMetalFormingProduct(product.id)
          ? 'Business &amp; Industrial &gt; Industrial Machinery'
          : 'Business &amp; Industrial &gt; Material Handling';
      const extraGallery =
        product.id === 'kaynak-masasi'
          ? (verifiedProductGalleries['kaynak-masasi'] ?? []).slice(1)
          : isMetalFormingProduct(product.id)
          ? (metalFormingExtras[product.id]?.gallery ?? []).slice(1)
          : [];
      const additionalImagesXml = extraGallery
        .map((g) => {
          const gFull = g.src.startsWith('http') ? g.src : `${baseUrl}${g.src.startsWith('/') ? '' : '/'}${g.src}`;
          const gUrl = gFull.includes('?') ? `${gFull}&v=mekanikya-3` : `${gFull}?v=mekanikya-3`;
          return `\n      <g:additional_image_link>${escapeXml(gUrl)}</g:additional_image_link>`;
        })
        .join('');
      const identifierExistsXml =
        product.id === 'kaynak-masasi' ? '\n      <g:identifier_exists>no</g:identifier_exists>' : '';

      return `    <item>
      <g:id>${escapeXml(pricing.sku)}</g:id>
      <g:title>${escapeXml(product.title)}</g:title>
      <g:description>${escapeXml(product.description || product.title)}</g:description>
      <g:link>${escapeXml(link)}</g:link>
      <g:image_link>${escapeXml(imageUrl)}</g:image_link>${additionalImagesXml}
      <g:condition>new</g:condition>
      <g:availability>${pricing.availability}</g:availability>
      <g:price>${pricing.price.toFixed(2)} TRY</g:price>
      <g:brand>Mekanikya</g:brand>
      <g:mpn>${escapeXml(pricing.sku)}</g:mpn>${identifierExistsXml}
      <g:google_product_category>${googleCategory}</g:google_product_category>
    </item>`;
    })
    .join('\n');

  const e013Xml = e013Pages
    .map((p) => {
      const livePrice =
        p.id in MISUMI_PRICE_SCHEDULES ? computeMisumiTryPrice(p.id, fx.rates, 0) : p.basePrice;
      const imgUrl = `${baseUrl}${p.heroImage}?v=mekanikya-3`;
      const googleCategory =
        p.id === 'calisma-tezgahi' || p.id === 'tekerlekli-calisma-tezgahi'
          ? 'Business &amp; Industrial &gt; Workbenches'
          : 'Business &amp; Industrial &gt; Material Handling';
      return `    <item>
      <g:id>${escapeXml(p.sku)}</g:id>
      <g:title>${escapeXml(p.title)}</g:title>
      <g:description>${escapeXml(p.metaDescription)}</g:description>
      <g:link>${escapeXml(`${baseUrl}${p.slug}`)}</g:link>
      <g:image_link>${escapeXml(imgUrl)}</g:image_link>
      <g:condition>new</g:condition>
      <g:availability>in_stock</g:availability>
      <g:price>${livePrice.toFixed(2)} TRY</g:price>
      <g:brand>Mekanikya</g:brand>
      <g:mpn>${escapeXml(p.mpn)}</g:mpn>
      <g:google_product_category>${googleCategory}</g:google_product_category>
    </item>`;
    })
    .join('\n');

  const itemsXml = [catalogItemsXml, e013Xml].filter(Boolean).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escapeXml(business.name)} Ürün Kataloğu</title>
    <link>${escapeXml(baseUrl)}</link>
    <description>${escapeXml(business.name)} Endüstriyel Ekipman ve Taşıma Sistemleri Google Merchant Feed</description>
${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
