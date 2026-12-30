import type { Metadata } from 'next';
import { getBusinessContent } from '@/lib/site-content';

export const metadata: Metadata = {
  title: 'KVKK Aydınlatma Metni ve Gizlilik Politikası | Mekanikya',
  description: 'Mekanikya kişisel verilerin korunması (6698 sayılı KVKK), gizlilik ilkeleri ve veri sahibi hakları hakkında aydınlatma metni.',
  alternates: { canonical: 'https://mekanikya.com.tr/kvkk' },
};

export default async function KvkkPage() {
  const business = await getBusinessContent();
  const email = business.email || 'info@mekanikya.com.tr';

  return (
    <main id="main">
      <div className="wrap product-breadcrumb">
        <a href="/">Ana Sayfa</a>
        <span>/</span>
        <span>KVKK ve Gizlilik</span>
      </div>

      <section className="wrap" style={{ maxWidth: '840px', margin: '40px auto', lineHeight: '1.7', color: '#1e293b' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '24px', color: '#0f172a' }}>
          KVKK Aydınlatma Metni ve Gizlilik Politikası
        </h1>

        <p style={{ fontSize: '1.05rem', color: '#475569', marginBottom: '28px' }}>
          <strong>{business.name}</strong> olarak 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında kişisel verilerinizin güvenliğine ve gizliliğine önem veriyoruz. Bu metin, internet sitemiz ve iletişim kanallarımız aracılığıyla paylaşılan verilerin hangi amaçlarla işlendiğini açıklar.
        </p>

        <article style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              1. Veri Sorumlusu
            </h2>
            <ul style={{ listStyleType: 'disc', paddingLeft: '24px', marginTop: '8px' }}>
              <li><strong>Veri Sorumlusu:</strong> {business.name}</li>
              <li><strong>Adres:</strong> {business.address}</li>
              <li><strong>Telefon &amp; WhatsApp:</strong> {business.phoneDisplay}</li>
              <li><strong>E-posta:</strong> <a href={`mailto:${email}`} style={{ textDecoration: 'underline' }}>{email}</a></li>
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              2. İşlenen Kişisel Veriler
            </h2>
            <p>
              Teklif talebi, sipariş veya iletişim süreçlerinde tarafınızca paylaşılan ad-soyad, telefon numarası, e-posta adresi, il/ilçe veya teslimat adresi, ürün/hizmet talep içeriği ile gönüllü olarak ilettiğiniz teknik ölçü ve fotoğraflar işlenebilir. Ayrıca internet sitesinin güvenli ve verimli çalışması için sınırlı teknik erişim ve performans verileri kaydedilebilir.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              3. Kişisel Verilerin İşlenme Amaçları
            </h2>
            <ul style={{ listStyleType: 'disc', paddingLeft: '24px', marginTop: '8px' }}>
              <li>Teklif taleplerinin değerlendirilmesi, keşif ve fiyatlandırma süreçlerinin yürütülmesi,</li>
              <li>Sipariş, imalat, teslimat, iade ve satış sonrası destek hizmetlerinin yerine getirilmesi,</li>
              <li>Müşteri iletişiminin sağlanması ve talep/şikâyetlerin yanıtlanması,</li>
              <li>Yasal yükümlülüklerin ve resmi kurum taleplerinin karşılanması.</li>
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              4. Toplama Yöntemi ve Hukuki Sebep
            </h2>
            <p>
              Kişisel verileriniz; telefon, WhatsApp, e-posta, internet sitemizdeki iletişim/teklif yönlendirmeleri ve yüz yüze görüşmeler aracılığıyla elektronik veya fiziki ortamda toplanır. Bu veriler KVKK&apos;nın 5. maddesi kapsamında bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması, hukuki yükümlülüklerin yerine getirilmesi ve veri sorumlusunun meşru menfaatleri hukuki sebeplerine dayanılarak işlenir.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              5. Kişisel Verilerin Aktarılması
            </h2>
            <p>
              Kişisel verileriniz üçüncü kişilere pazarlama amacıyla satılmaz veya devredilmez. Veriler yalnızca hizmetin ifası için gerekli olduğu ölçüde kargo/ambar/nakliye firmalarıyla, internet sitesi barındırma/altyapı sağlayıcılarıyla ve yasal zorunluluk halinde yetkili kamu kurum ve kuruluşlarıyla paylaşılabilir.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              6. Veri Güvenliği ve Saklama Süresi
            </h2>
            <p>
              Kişisel verileriniz, işlenme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen zamanaşımı süreleri boyunca saklanır; süre sonunda veya talep üzerine mevzuata uygun şekilde silinir, yok edilir veya anonim hale getirilir. Yetkisiz erişim, kayıp veya değişikliğe karşı makul teknik ve idari tedbirler uygulanır.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              7. KVKK Madde 11 Kapsamındaki Haklarınız ve Başvuru
            </h2>
            <p>
              6698 sayılı Kanun&apos;un 11. maddesi uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, amacına uygun kullanılıp kullanılmadığını öğrenme, eksik veya yanlış işlenen verilerin düzeltilmesini isteme, şartlar dâhilinde silinmesini veya yok edilmesini talep etme ve kanuna aykırı işleme nedeniyle zararın giderilmesini isteme haklarına sahipsiniz.
            </p>
            <p style={{ marginTop: '12px' }}>
              Haklarınıza ilişkin başvurularınızı aşağıdaki iletişim bilgileri üzerinden bize iletebilirsiniz:
            </p>
            <ul style={{ listStyleType: 'disc', paddingLeft: '24px', marginTop: '12px' }}>
              <li><strong>Telefon &amp; WhatsApp:</strong> {business.phoneDisplay}</li>
              <li><strong>E-posta:</strong> {email}</li>
              <li><strong>Adres:</strong> {business.address}</li>
            </ul>
          </div>
        </article>
      </section>
    </main>
  );
}
