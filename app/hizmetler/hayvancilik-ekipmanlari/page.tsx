import type { Metadata } from 'next';
import { getIndustrialServiceBySlug } from '@/lib/industrial-services-data';
import { business } from '@/lib/catalog';
import IndustrialServiceDetail from '@/components/industrial-service-detail';
import { livestockProducts } from './products';

const service = getIndustrialServiceBySlug('hayvancilik-ekipmanlari');

export const metadata: Metadata = {
  title: { absolute: service.metaTitle },
  description: service.metaDescription,
  alternates: { canonical: business.siteUrl + service.href },
};

export default function LivestockEquipmentPage() {
  return (
    <div className="livestock-service">
      <style>{`
        .livestock-service .service-detail-gallery {grid-template-columns:repeat(2,minmax(0,1fr));}
        .livestock-service .service-detail-photo:nth-child(2) img {object-fit:contain;background:#fff;}
        .livestock-service .he-product {border-top:1px solid #dce5ec;padding-block:28px;}
        .livestock-service .he-specs {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 24px;margin:16px 0;}
        .livestock-service .he-specs div {display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:12px;padding:10px 0;border-bottom:1px solid #dce5ec;}
        .livestock-service .he-specs dd {margin:0;font-weight:600;overflow-wrap:anywhere;}
        .livestock-service .he-actions {display:flex;flex-wrap:wrap;gap:12px;margin-top:20px;}
        @media(max-width:640px){
          .livestock-service .service-detail-gallery,.livestock-service .he-specs {grid-template-columns:minmax(0,1fr);}
          .livestock-service .he-actions a {width:100%;white-space:normal;text-align:center;justify-content:center;}
        }
      `}</style>
      <IndustrialServiceDetail service={service} imageAlts={[
        'Büyükbaş ahır girişinde yatay borulu metal kapı, örnek uygulama fotoğrafı',
        'Dikdörtgen dış çerçeveli ve çapraz takviyeli metal hayvan geçiş kapısı, örnek uygulama fotoğrafı',
      ]}>
        <section aria-labelledby="livestock-products" style={{marginTop: 40}}>
          <h2 id="livestock-products">Ürünlerimiz</h2>
          {livestockProducts.map((product) => (
            <article className="he-product" key={product.code} aria-labelledby={product.id}>
              <p className="overline">{product.code} / {product.revision}</p>
              <h3 id={product.id}>{product.title}</h3>
              <p>{product.description}</p>
              <h4>Referans teknik özellikler</h4>
              <dl className="he-specs">
                {product.specs.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
              <p className="service-detail-notice">{product.specNotice}</p>
              <h4>Kullanım alanları</h4>
              <ul>{product.uses.map((item) => <li key={item}>{item}</li>)}</ul>
              <h4>Montaj ve müşteriye özel seçenekler</h4>
              <ul>{product.options.map((item) => <li key={item}>{item}</li>)}</ul>
              <p className="service-detail-notice">{product.safetyNotice}</p>
              <div className="he-actions">
                <a className="cta-ghost" href={product.catalog} target="_blank" rel="noopener noreferrer">{product.code} Ürün Kataloğunu İncele (PDF)</a>
                <a className="cta" href={`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(product.whatsappMessage)}`} target="_blank" rel="noopener noreferrer">WhatsApp'tan Teklif Al</a>
              </div>
            </article>
          ))}
        </section>
      </IndustrialServiceDetail>
    </div>
  );
}
