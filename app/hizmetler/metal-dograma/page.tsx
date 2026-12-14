import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { business } from '@/lib/catalog';
import IndustrialServiceDetail from '@/components/industrial-service-detail';
import { activeIndustrialServiceSlugs, getIndustrialServiceBySlug } from '@/lib/industrial-services-data';

const service = getIndustrialServiceBySlug('metal-dograma');

const isActive = activeIndustrialServiceSlugs.includes(service.slug);

export const metadata: Metadata = {
  robots: { index: isActive, follow: isActive },
  title: service.metaTitle,
  description: service.metaDescription,
  alternates: { canonical: business.siteUrl + service.href },
};

export default function MetalDogramaPage() {
  if (!isActive) notFound();
  return (
    <IndustrialServiceDetail service={service}>
      <section id="ck-04a-tr" className="service-detail-copy" style={{ marginTop: 32 }}>
        <h2>Metal Sera Kapısı</h2>
        <p>CK-04A-TR — Bahçe seraları ve küçük ölçekli tarımsal üretim alanları için yerinde ölçüye göre uyarlanabilir tek kanatlı, menteşeli metal kapı iskeleti.</p>
        <p>Referans ölçüler: dikmeler dahil genişlik 1080 mm, toplam yükseklik 2000 mm, kapı kanadı 977 × 1980 mm. Kanat profili 30 × 30 × 1,5 mm; dikme profili 40 × 40 × 2 mm. Orta yatay kayıt, iki menteşe ve taban plakalı dikme bağlantısı bulunur.</p>
        <p>Kaplama, kapatma donanımı ve montaj detayları saha koşullarına göre belirlenir. Bu çalışma bir örnek tasarımdır; tamamlanmış Mekanikya uygulaması değildir.</p>
        <div className="service-detail-gallery service-detail-gallery-standard">
          <div className="service-detail-photo">
            <img src="/images/celik-konstruksiyon/ck-04a-tr/sera-kapisi-referans.png" alt="Tek kanatlı metal sera kapısı, örnek sera uygulaması" loading="lazy" style={{ objectFit: 'contain' }} />
          </div>
        </div>
        <p className="service-detail-notice">Örnek uygulama fotoğrafı — Mekanikya tarafından tamamlanmış bir iş değildir.</p>
        <p><a href="/images/celik-konstruksiyon/ck-04a-tr/MEKANIKYA_CK-04A-TR_Katalog.pdf" target="_blank" rel="noopener noreferrer">CK-04A-TR tasarım kataloğunu görüntüle (PDF)</a>{' · '}<a href="/images/celik-konstruksiyon/ck-04a-tr/MEKANIKYA_CK-04A-TR_Katalog.pdf" download>PDF indir</a></p>
      </section>
      <p style={{ marginTop: 32 }}>
        Demir kapı, bahçe kapısı, balkon ve merdiven korkulukları için{' '}
        <a href="/hizmetler/demir-kapi-ve-korkuluk-sistemleri">Demir Kapı ve Korkuluk Sistemleri</a> sayfamızı,
        araç park alanları, bina girişleri ve yükleme alanlarının üzerini kapatmak için{' '}
        <a href="/hizmetler/sundurma-ve-celik-cati-garaj-sistemleri">sundurma, çelik çatı ve garaj sistemlerimizi</a> inceleyebilirsiniz.
      </p>
    </IndustrialServiceDetail>
  );
}
