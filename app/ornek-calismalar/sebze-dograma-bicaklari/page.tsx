import { business } from '@/lib/catalog';
import type { Metadata } from 'next';
import { ArrowUpRight, MessageCircle } from 'lucide-react';

const canonical = business.siteUrl + '/ornek-calismalar/sebze-dograma-bicaklari';
const title = 'Sebze Doğrama Makinesi Diski ve Bıçak İmalatı | Mekanikya';
const description = 'Sebze doğrama makinesi yedek parça, kesim diski ve bıçak imalatı. Bulunamayan disklerin numuneden yeniden üretimi ve bıçak yenileme için teklif alın.';

export const metadata: Metadata = {
  alternates: { canonical },
  title: { absolute: title },
  description,
  robots: { index: true, follow: true },
  openGraph: {
    title, description, url: canonical, type: 'website', locale: 'tr_TR',
    images: [{ url: business.siteUrl + '/images/calisma-sebze-dograma/diskler.jpg', alt: 'Sebze doğrama makinesi kesim diskleri' }],
  },
};

export default function VegetableBladesCase() {
  const whatsapp = 'https://wa.me/' + business.whatsapp + '?text=' + encodeURIComponent(
    'Merhaba, sebze doğrama makinesi kesim diski / bıçak imalatı için teklif almak istiyorum.\nMarka ve model:\nDisk tipi ve ölçüleri:\nAdet:\nVarsa numune veya fotoğraf:'
  );
  return (
    <main id="main">
      <section className="page-banner">
        <div className="wrap">
          <p className="overline">ÖRNEK ÇALIŞMA / YEDEK PARÇA İMALATI</p>
          <h1>Sebze Doğrama Makinesi Diski ve Bıçak İmalatı</h1>
          <p>Endüstriyel sebze doğrama makineleri için kesim diski, disk bıçağı ve yedek bıçakların numuneden yeniden imalatı ve yenilenmesi.</p>
        </div>
      </section>
      <section className="wrap case-study">
        <div className="case-copy">
          <p className="overline">NUMUNEDEN İMALAT</p>
          <h2>Sebze doğrama makinesi yedek parça ve kesim diski imalatı</h2>
          <p>Yedek parçası bulunamayan, aşınmış veya hasar görmüş sebze doğrama makineleri için mevcut diski ve bıçakları inceleyerek yeniden imalat yapıyoruz. Yalnızca bıçak değişimi değil, gerektiğinde kesim diskinin tamamının yeniden üretilmesi de hizmet kapsamımızdadır.</p>
          <p>Dilimleme diski, rende diski, doğrama diski ve bıçaklı kesme diski taleplerini makinenin marka ve modeli, mevcut numune, bağlantı ölçüleri ve istenen kesim tipine göre değerlendiriyoruz. Uyum, malzemenin gıda ile temasa uygunluğu ve güvenli çalışma şartları imalat öncesinde belirlenir.</p>
          <h2>Örnek çalışma: sebze doğrama makinesi bıçak yenileme</h2>
          <p>Bu uygulamada sebze doğrama makinesinin bıçak değişimini gerçekleştirdik. Fotoğraflar, üzerinde çalışılan makineyi ve farklı kesim disklerini gösteriyor.</p>
          <p className="case-highlight">Hizmet kapsamı: numuneden kesim diski imalatı, yedek bıçak imalatı ve bıçak yenileme.</p>
        </div>
        <div className="case-gallery">
          <figure><img width="1496" height="1496" loading="lazy" src="/images/calisma-sebze-dograma/makine.jpg" alt="Endüstriyel sebze doğrama makinesinin bıçak ve disk bağlantı bölümü"/><figcaption>Çalışmaya konu olan sebze doğrama makinesi</figcaption></figure>
          <figure><img width="1496" height="1496" loading="lazy" src="/images/calisma-sebze-dograma/bicak-seti.jpg" alt="Sebze doğrama makinesi kesim diskleri ve yedek bıçakları"/><figcaption>Sebze doğrama makinesi bıçakları</figcaption></figure>
          <figure><img width="1496" height="1496" loading="lazy" src="/images/calisma-sebze-dograma/diskler.jpg" alt="Numuneden yeniden imalata konu olabilecek sebze doğrama makinesi kesim diskleri"/><figcaption>Sebze doğrama makinesi kesim diskleri</figcaption></figure>
        </div>
      </section>
      <section className="service-cta">
        <div className="wrap">
          <h2>Sebze doğrama makinesi diski veya bıçağı için teklif alın</h2>
          <p>Makinenizin marka ve modelini, mevcut diskin fotoğrafını veya numunesini, ölçülerini ve ihtiyaç duyduğunuz adedi paylaşın. Merzifon / Amasya merkezli olarak özel imalat taleplerinizi değerlendiriyoruz.</p>
          <a className="cta light" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> WhatsApp'tan Disk ve Bıçak Teklifi Al <ArrowUpRight size={18}/></a>
          <p><a href="/iletisim">Diğer iletişim seçenekleri</a></p>
        </div>
      </section>
    </main>
  );
}
