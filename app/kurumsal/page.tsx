import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { business } from '@/lib/catalog';
import ProductImage from '@/components/product-image';
import { hasVerifiedProductImage } from '@/lib/verified-product-images';
export const metadata: Metadata = {
  title: 'Kurumsal | Mekanikya',
  description:
    'Mekanikya kurumsal yaklaşımı: özel üretim fabrika taşıma ekipmanları, makine revizyonu ve restorasyonu, numuneden parça imalatı ve tersine mühendislik.',
  alternates: { canonical: business.siteUrl + '/kurumsal' },
};

const workflowSteps = [
  ['01', 'Talebinizi dinliyoruz', 'Taşıma ekipmanı veya makine parçası ihtiyacınızı, parça ölçülerini ve kullanım amacını birlikte ele alıyoruz.'],
  ['02', 'Teknik detayları netleştiriyoruz', 'Fotoğraf, numune, teknik resim veya yerinde incelemeyle çalışma koşullarını değerlendiriyoruz.'],
  ['03', 'Mühendislik ve teklif', 'Uygunluk, malzeme seçimi, maliyet ve teslim koşulları netleştikten sonra imalata geçiyoruz.'],
];

export default function About() {
  const imageId = 'profil-tasima-arabasi';
  return (
    <main id="main">
      <section className="page-banner">
        <div className="wrap">
          <p className="overline">ANA SAYFA / KURUMSAL</p>
          <h1>Mekanikya hakkında</h1>
          <p>Ölçüye, kullanım alanına ve gerçek ihtiyaca odaklanan mühendislik yaklaşımı.</p>
        </div>
      </section>

      <section className={'wrap corporate-story' + (hasVerifiedProductImage(imageId) ? '' : ' corporate-story-no-image')}>
        <div>
          <p className="overline">ÇALIŞMA YAKLAŞIMIMIZ</p>
          <h2>
            İhtiyacı birlikte
            <br />
            netleştirelim.
          </h2>
          <p>
            Mekanikya, Merzifon 100. Yıl Sanayi Sitesi&apos;ndeki atölyesinde; özel üretim fabrika ve atölye içi taşıma ekipmanları,
            makine revizyonu ve restorasyonu, numuneden parça imalatı, tersine mühendislik ve teknik çizim hizmetleri sunar.
          </p>
          <p>
            Merzifon merkezli yapımızla Merzifon OSB, Amasya, Suluova, Havza, Çorum ve Samsun sanayi havzalarında ihtiyacın doğru
            tanımlanmasını başlangıç noktası kabul ediyoruz. İster fabrikanızın parça akışına özel bir talaş arabası veya taşıma kasası,
            isterse tedarik edilemeyen veya aşınmış bir makine parçasının yeniden üretimi olsun; değerlendirmeyi doğrudan iş parçasının
            ölçüsü, yükü ve çalışma ortamına göre şekillendiriyoruz.
          </p>
          <p>
            Teknik çiziminiz olmasa da fotoğraf veya numuneyle başlayabiliriz. Teknik uygunluk, malzeme seçimi, fiyat ve teslim
            süresi talep özelinde mühendislik değerlendirmesiyle netleşir.
          </p>
          <a className="cta" href="/iletisim">
            Bizimle iletişime geçin <ArrowUpRight size={18} />
          </a>
        </div>
        <ProductImage id={imageId} title="Profil taşıma arabası" />
      </section>

      <section className="wrap" style={{ paddingBottom: '48px' }} aria-labelledby="field-experience-heading">
        <p className="overline">SAHA VE MÜHENDİSLİK TECRÜBESİ</p>
        <h2 id="field-experience-heading" style={{ fontSize: '28px', color: '#122d40', margin: '0 0 18px' }}>
          Atölye ve saha mühendisliği tecrübesi
        </h2>
        <figure style={{ margin: 0, background: '#ffffff', border: '1px solid #dce5ec', overflow: 'hidden' }}>
          <img
            src="/images/kurumsal/kurumsal_01_atolye_muhendis.webp"
            alt="Mekanikya atölye ve saha mühendisliği tecrübesi"
            width={1200}
            height={596}
            loading="lazy"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
          <figcaption style={{ padding: '14px 18px', fontSize: '14px', color: '#334155', borderTop: '1px solid #e2e8f0' }}>
            Atölye ve saha mühendisliği tecrübesi — Merzifon merkezli mühendislik ve uygulama takibi.
          </figcaption>
        </figure>
      </section>

      <section className="wrap corporate-steps">
        <h2>Nasıl ilerliyoruz?</h2>
        <div>
          {workflowSteps.map(([n, title, text]) => (
            <article key={n}>
              <span>{n}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
