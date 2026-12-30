import type { Metadata } from 'next';
import { getBusinessContent } from '@/lib/site-content';

export const metadata: Metadata = {
  title: 'Ön Bilgilendirme Formu | Mekanikya',
  description: 'Mekanikya sipariş öncesi ön bilgilendirme formu; satıcı bilgileri, fiyat, teslimat ve 14 gün cayma hakkı koşulları.',
  alternates: { canonical: 'https://mekanikya.com.tr/on-bilgilendirme-formu' },
};

export default async function OnBilgilendirmeFormuPage() {
  const business = await getBusinessContent();
  const email = business.email || 'info@mekanikya.com.tr';

  return (
    <main id="main">
      <div className="wrap product-breadcrumb">
        <a href="/">Ana Sayfa</a>
        <span>/</span>
        <span>Ön Bilgilendirme Formu</span>
      </div>

      <section className="wrap" style={{ maxWidth: '840px', margin: '40px auto', lineHeight: '1.7', color: '#1e293b' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '24px', color: '#0f172a' }}>
          Ön Bilgilendirme Formu
        </h1>

        <p style={{ fontSize: '1.05rem', color: '#475569', marginBottom: '28px' }}>
          Bu Ön Bilgilendirme Formu, 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği kapsamında, Alıcı&apos;nın sipariş onayı öncesinde temel ürün, fiyat, teslimat ve cayma koşulları hakkında bilgilendirilmesi amacıyla hazırlanmıştır.
        </p>

        <article style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              1. Satıcı Bilgileri
            </h2>
            <ul style={{ listStyleType: 'disc', paddingLeft: '24px', marginTop: '8px' }}>
              <li><strong>Satıcı Adı / Marka:</strong> {business.name}</li>
              <li><strong>Adres:</strong> {business.address}</li>
              <li><strong>Telefon &amp; WhatsApp:</strong> {business.phoneDisplay}</li>
              <li><strong>E-posta:</strong> <a href={`mailto:${email}`} style={{ textDecoration: 'underline' }}>{email}</a></li>
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              2. Ürün Nitelikleri ve Fiyatlandırma
            </h2>
            <p>
              Siparişe konu ürünün cinsi, ölçüleri, temel teknik özellikleri ve vergi durumu ilgili ürün sayfasında veya teklif aşamasında Alıcı ile paylaşılan yazılı bilgilendirmede yer alır. Özel ölçü veya projeye bağlı ürünlerde nihai teknik kapsam ve fiyat teklifi, sipariş öncesinde Alıcı&apos;nın onayına sunulur.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              3. Teslimat, Nakliye ve Ödeme Koşulları
            </h2>
            <p>
              Nakliye / kargo / ambar bedeli ile ödeme yöntemi, ürünün hacmi, ağırlığı ve teslimat il/ilçesine göre belirlenir ve sipariş kesinleşmeden önce Alıcı&apos;ya açıkça bildirilir. Teslimat, Alıcı&apos;nın onayladığı adrese ve bildirilen teslim süresi içinde gerçekleştirilir.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              4. Cayma Hakkı (14 Gün)
            </h2>
            <p>
              Alıcı, standart (stoklu) ürünlerin teslim tarihinden itibaren <strong>14 gün</strong> içinde hiçbir gerekçe göstermeksizin ve cezai şart ödemeksizin cayma hakkını kullanabilir. Cayma bildiriminin bu süre dolmadan telefon, WhatsApp veya e-posta aracılığıyla yazılı olarak <strong>{business.name}</strong>&apos;ya iletilmesi gerekmektedir.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              5. Cayma Hakkı İstisnaları
            </h2>
            <p>
              6502 sayılı Kanun ve Mesafeli Sözleşmeler Yönetmeliği uyarınca; <em>alıcının istekleri veya özel ölçü/proje talepleri doğrultusunda üretilen ürünlerde</em> cayma hakkı kullanılamaz. Ürün mutabık kalınan ölçülere uymuyor veya kusurlu ise ücretsiz düzeltme veya değişim hakkı saklıdır. İade kargo ve süreç detayları için{' '}
              <a href="/iade-politikasi" style={{ textDecoration: 'underline', fontWeight: 600 }}>İade ve İptal Politikası</a> ile{' '}
              <a href="/mesafeli-satis-sozlesmesi" style={{ textDecoration: 'underline', fontWeight: 600 }}>Mesafeli Satış Sözleşmesi</a> sayfalarını inceleyebilirsiniz.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              6. Şikâyet ve İletişim Kanalları
            </h2>
            <p>
              Sipariş öncesi bilgi alma, şikâyet veya iade başvurularınız için aşağıdaki kanalları kullanabilirsiniz:
            </p>
            <ul style={{ listStyleType: 'disc', paddingLeft: '24px', marginTop: '12px' }}>
              <li><strong>Telefon &amp; WhatsApp:</strong> {business.phoneDisplay}</li>
              <li><strong>E-posta:</strong> {email}</li>
              <li><strong>Adres:</strong> {business.address}</li>
            </ul>
            <p style={{ marginTop: '12px' }}>
              Tüketiciler, uyuşmazlıklara ilişkin başvurularını ilgili mevzuattaki parasal sınırlar dâhilinde Tüketici Hakem Heyetlerine veya Tüketici Mahkemelerine yapabilirler.
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}
