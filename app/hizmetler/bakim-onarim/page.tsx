import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ClipboardCheck,
  Cog,
  DoorOpen,
  Droplets,
  Flame,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { business } from '@/lib/catalog';
import { ServiceDetailHeader } from '@/components/industrial-service-detail';
import ServiceSolutions from '@/components/service-solutions';
import { activeIndustrialServiceSlugs, getIndustrialServiceBySlug } from '@/lib/industrial-services-data';

const service = getIndustrialServiceBySlug('bakim-onarim');
const isActive = activeIndustrialServiceSlugs.includes(service.slug);

export const metadata: Metadata = {
  robots: { index: isActive, follow: isActive },
  title: { absolute: service.metaTitle },
  description: service.metaDescription,
  alternates: { canonical: business.siteUrl + service.href },
};

const coreServices = [
  {
    icon: Flame,
    title: 'Yerinde kaynak tamiri',
    desc: 'Kırılan, çatlayan veya güçlendirme gerektiren metal aksam için sahada kaynak tamiri.',
  },
  {
    icon: Droplets,
    title: 'Çatı oluk tamiri',
    desc: 'Sızdıran veya hasarlı oluk ve sac birleşim noktalarının kontrollü onarımı.',
  },
  {
    icon: DoorOpen,
    title: 'Kapı / menteşe onarımı',
    desc: 'Sarkma, kırık menteşe, sürgü ve kilit karşılığı arızalarının yerinde ayarı ve onarımı.',
  },
  {
    icon: Wrench,
    title: 'Mekanik bakım',
    desc: 'İş yeri, atölye ve tesis ekipmanlarında planlı kontrol ve arıza giderme.',
  },
  {
    icon: Cog,
    title: 'Rulman değişimi',
    desc: 'Aşınmış rulman, yatak ve burçların sökülmesi, yenilenmesi ve kontrolü.',
  },
];

const realWorkshopPhotos = [
  {
    src: '/images/bakim-onarim/01-tornada-ic-cap-olcumu.webp',
    step: '01 · İç Çap Ölçümü',
    alt: 'Konveyör rulosunun lunet üzerinde tornada iç çapının büyütülüp kumpasla kontrolü',
    caption: 'Konveyör rulosunun lunet üzerinde tornada iç çapının büyütülüp kumpasla kontrolü',
    width: 1200,
    height: 1970,
  },
  {
    src: '/images/bakim-onarim/02-asinmis-rulo-yatagi.webp',
    step: '02 · Onarım Öncesi',
    alt: 'Rulman arızası nedeniyle aşınan konveyör rulo yatağı (onarım öncesi)',
    caption: 'Rulman arızası nedeniyle aşınan konveyör rulo yatağı (onarım öncesi)',
    width: 1200,
    height: 1600,
  },
  {
    src: '/images/bakim-onarim/03-komple-konveyor-rulosu.webp',
    step: '03 · Komple Rulo',
    alt: 'Bakıma alınan konveyör rulosu (büyük rulman uygulamasına hazırlık)',
    caption: 'Bakıma alınan konveyör rulosu (büyük rulman uygulamasına hazırlık)',
    width: 1200,
    height: 1600,
  },
  {
    src: '/images/bakim-onarim/saha_01_yerinde_kaynak_kapi.webp',
    step: '04 · Saha Kaynağı',
    alt: 'Yerinde kaynak ve demir kapı direği onarım / kurulum çalışması',
    caption: 'Yerinde kaynak ve demir kapı direği onarım / kurulum çalışması',
    width: 1200,
    height: 868,
  },
];

const processSteps = [
  {
    num: '01',
    title: 'Fotoğraf ve Konum Gönderin',
    desc: "Yapılacak işin fotoğrafını ve konumunu WhatsApp'tan paylaşın; ön değerlendirmeyi hızla yapalım.",
  },
  {
    num: '02',
    title: 'Keşif ve Usta Planlaması',
    desc: 'Makine mühendisi kontrolünde işin kapsamını belirleyip işe uygun uzman ustayı sahaya planlayalım.',
  },
  {
    num: '03',
    title: 'Yerinde Uygulama Takibi',
    desc: 'Ölçülendirme, malzeme seçimi ve saha uygulamasını tek muhatap olarak Mekanikya takip etsin.',
  },
  {
    num: '04',
    title: 'Kontrol ve Teslimat',
    desc: 'Uygulama tamamlandığında işlev ve işçilik kontrollerini yapıp eksiksiz teslim edelim.',
  },
];

export default function BakimOnarimPage() {
  if (!isActive) notFound();
  const waHref = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(service.whatsappMessage)}`;

  return (
    <main id="main" className="wrap service-detail-wrap service-detail-layout repair-page">
      <style>{`
        .repair-model-banner {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          background: #f4f7f9;
          border: 1px solid #d7e1e8;
          border-left: 4px solid #122d40;
          padding: 20px 24px;
          margin: 20px 0 28px;
          max-width: 900px;
        }
        .repair-model-icon {
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          background: #122d40;
          color: #ffffff;
          border-radius: 4px;
        }
        .repair-model-banner strong {
          display: block;
          font-size: 18px;
          line-height: 1.35;
          color: #122d40;
          margin-bottom: 6px;
        }
        .repair-model-banner p {
          margin: 0;
          font-size: 15px;
          line-height: 1.6;
          color: #334155;
        }
        .repair-section-title {
          font-size: 24px;
          font-weight: 700;
          color: #122d40;
          margin: 38px 0 18px;
        }
        .repair-core-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 18px;
        }
        .repair-core-card {
          background: #ffffff;
          border: 1px solid #dce5ec;
          border-top: 3px solid #214e73;
          padding: 20px;
        }
        .repair-core-card h3 {
          margin: 12px 0 6px;
          font-size: 17px;
          font-weight: 700;
          color: #122d40;
        }
        .repair-core-card p {
          margin: 0;
          font-size: 14px;
          line-height: 1.55;
          color: #475569;
        }
        .repair-steps-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
        }
        @media (max-width: 960px) {
          .repair-steps-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 560px) {
          .repair-steps-grid {
            grid-template-columns: 1fr;
          }
        }
        .repair-step-card {
          background: #f8fafc;
          border: 1px solid #dce5ec;
          padding: 20px;
        }
        .repair-step-num {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 13px;
          font-weight: 700;
          color: #c64823;
          margin-bottom: 10px;
        }
        .repair-step-card h3 {
          margin: 0 0 8px;
          font-size: 17px;
          font-weight: 700;
          color: #122d40;
        }
        .repair-step-card p {
          margin: 0;
          font-size: 14px;
          line-height: 1.55;
          color: #475569;
        }
        .repair-cta-box {
          margin-top: 34px;
          padding: 28px 26px;
          background: #122d40;
          color: #ffffff;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
        }
        .repair-cta-box h2 {
          margin: 0 0 8px;
          font-size: 22px;
          color: #ffffff;
        }
        .repair-cta-box p {
          margin: 0;
          font-size: 15px;
          line-height: 1.6;
          color: #dbe5ec;
          max-width: 620px;
        }
        .repair-cta-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        .repair-workshop-intro {
          margin: 0 0 18px;
          font-size: 15px;
          line-height: 1.6;
          color: #475569;
          max-width: 780px;
        }
        .repair-workshop-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
        }
        @media (max-width: 1024px) {
          .repair-workshop-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 560px) {
          .repair-workshop-grid {
            grid-template-columns: 1fr;
          }
        }
        .repair-workshop-card {
          margin: 0;
          background: #ffffff;
          border: 1px solid #dce5ec;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .repair-workshop-media {
          position: relative;
          width: 100%;
          aspect-ratio: 3 / 4;
          background: #f1f5f9;
          overflow: hidden;
        }
        .repair-workshop-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .repair-workshop-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          background: rgba(18, 45, 64, 0.92);
          color: #ffffff;
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 700;
          padding: 4px 8px;
          letter-spacing: 0.03em;
        }
        .repair-workshop-card figcaption {
          padding: 14px 16px;
          font-size: 14px;
          line-height: 1.5;
          color: #1e293b;
          font-weight: 500;
        }
        @media (max-width: 560px) {
          .repair-cta-actions {
            width: 100%;
            flex-direction: column;
          }
          .repair-cta-actions a {
            width: 100%;
          }
        }
      `}</style>

      <ServiceDetailHeader title={service.title} />

      <div className="repair-model-banner" role="region" aria-label="Çalışma modelimiz">
        <div className="repair-model-icon" aria-hidden="true">
          <ShieldCheck size={24} />
        </div>
        <div>
          <strong>Makine mühendisi kontrolünde usta organizasyonu ve yerinde iş takibi.</strong>
          <p>
            İşin kapsamına göre uzman ustayı sahaya yönlendiriyor; ölçülendirme, uygulama kontrolü ve teslimatı tek muhatap olarak Mekanikya takip ediyor.
          </p>
        </div>
      </div>

      <div className="service-detail-copy">
        {service.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
      </div>

      <section aria-labelledby="repair-workshop-heading">
        <h2 id="repair-workshop-heading" className="repair-section-title">
          Gerçek Atölye Çalışması — Konveyör Rulo Yatağı ve Rulman Onarımı
        </h2>
        <p className="repair-workshop-intro">
          Rulman değişimi ve mekanik bakım kapsamında atölyemizde gerçekleştirilen konveyör rulo yatağı onarımından gerçek fotoğraflar:
        </p>
        <div className="repair-workshop-grid">
          {realWorkshopPhotos.map((photo, idx) => (
            <figure key={photo.src} className="repair-workshop-card">
              <div className="repair-workshop-media">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                />
                <span className="repair-workshop-badge">{photo.step}</span>
              </div>
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section aria-labelledby="repair-core-heading">
        <h2 id="repair-core-heading" className="repair-section-title">Öne çıkan bakım ve yerinde tamirat alanlarımız</h2>
        <div className="repair-core-grid">
          {coreServices.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="repair-core-card">
                <Icon size={24} color="#214e73" aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="repair-process-heading">
        <h2 id="repair-process-heading" className="repair-section-title">
          <ClipboardCheck size={22} style={{ verticalAlign: '-4px', marginRight: 8, color: '#214e73' }} aria-hidden="true" />
          Nasıl çalışıyoruz?
        </h2>
        <div className="repair-steps-grid">
          {processSteps.map((step) => (
            <article key={step.num} className="repair-step-card">
              <span className="repair-step-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="repair-cta-box">
        <div>
          <h2>Fotoğrafını ve konumunu WhatsApp&apos;tan gönder → Keşif ve usta planlamasını yapalım</h2>
          <p>{service.ctaText}</p>
        </div>
        <div className="repair-cta-actions">
          <a className="cta" href={waHref} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} /> {service.ctaButton}
          </a>
          <a className="cta-secondary-dark" href={'tel:' + business.phone}>
            <Phone size={18} /> {business.phoneDisplay} Ara
          </a>
        </div>
      </div>

      <ServiceSolutions title={service.listTitle} items={service.items} />
    </main>
  );
}
