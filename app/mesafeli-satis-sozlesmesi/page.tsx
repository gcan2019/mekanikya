import type { Metadata } from 'next';
import { getBusinessContent } from '@/lib/site-content';

export const metadata: Metadata = {
  title: 'Mesafeli Satış Sözleşmesi | Mekanikya',
  description: 'Mekanikya mesafeli satış sözleşmesi; teslimat, cayma hakkı, özel ölçü imalat istisnası ve iade koşulları.',
  alternates: { canonical: 'https://mekanikya.com.tr/mesafeli-satis-sozlesmesi' },
};

export default async function MesafeliSatisSozlesmesiPage() {
  const business = await getBusinessContent();
  const email = business.email || 'info@mekanikya.com.tr';

  return (
    <main id="main">
      <div className="wrap product-breadcrumb">
        <a href="/">Ana Sayfa</a>
        <span>/</span>
        <span>Mesafeli Satış Sözleşmesi</span>
      </div>

      <section className="wrap" style={{ maxWidth: '840px', margin: '40px auto', lineHeight: '1.7', color: '#1e293b' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '24px', color: '#0f172a' }}>
          Mesafeli Satış Sözleşmesi
        </h1>

        <p style={{ fontSize: '1.05rem', color: '#475569', marginBottom: '28px' }}>
          İşbu Mesafeli Satış Sözleşmesi, 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği uyarınca, aşağıda bilgileri yer alan Satıcı ile internet sitesi veya uzaktan iletişim araçları üzerinden sipariş veren Alıcı arasındaki hak ve yükümlülükleri düzenler.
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
              2. Sözleşmenin Konusu ve Kapsamı
            </h2>
            <p>
              İşbu sözleşmenin konusu; Alıcı&apos;nın <strong>{business.name}</strong> tarafından sunulan standart veya siparişe özel üretilen endüstriyel ekipman ve ürünleri uzaktan iletişim araçlarıyla sipariş etmesi, bu ürünlerin satışı ve teslimine ilişkin tarafların hak ve yükümlülüklerinin belirlenmesidir.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              3. Ürün Bilgileri, Fiyat ve Ödeme Koşulları
            </h2>
            <p>
              Ürünün temel nitelikleri, teknik özellikleri, satış fiyatı ve vergi durumu ilgili ürün sayfasında veya Alıcı ile paylaşılan yazılı teklifte belirtilir. Teslimat/nakliye bedeli ve ödeme yöntemi, siparişin kapsamına ve teslimat adresine göre sipariş onayı öncesinde Alıcı&apos;ya açıkça bildirilir. Alıcı, toplam tutarı onaylamadan herhangi bir ödeme yükümlülüğü altına girmez.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              4. Teslimat ve İfa
            </h2>
            <p>
              Standart (stoklu) ürünler sipariş onayının ardından bildirilen süre içerisinde kargo, ambar veya doğrudan teslimat yoluyla Alıcı&apos;ya ulaştırılır. Siparişe özel üretilen ürünlerde imalat ve teslim süresi, teknik detaylar netleştirildiğinde teklifte ve sipariş onayında ayrıca belirtilir. Alıcı, teslimat sırasında pakette veya üründe gözle görülür bir hasar tespit ederse taşıyıcı firma yetkilisi ile birlikte hasar tespit tutanağı düzenletmelidir.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              5. Cayma Hakkı
            </h2>
            <p>
              Alıcı, standart (stoklu) ürünler için ürünün kendisine veya gösterdiği adresteki kişi/kuruluşa teslim edildiği tarihten itibaren <strong>14 gün</strong> içinde herhangi bir gerekçe göstermeksizin ve cezai şart ödemeksizin sözleşmeden cayma hakkını kullanabilir. Cayma hakkı bildiriminin bu süre içinde yukarıdaki iletişim kanallarından yazılı olarak tarafımıza ulaştırılması gerekir.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              6. Özel Ölçü ve İsteğe Bağlı İmalat İstisnası
            </h2>
            <p>
              6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği uyarınca; <em>alıcının istekleri veya açıkça kişisel/işletmesel ihtiyaçları doğrultusunda hazırlanan, özel ölçü ve projeye göre imal edilen ürünlerde</em> cayma ve keyfi iade hakkı geçerli değildir. Ancak ürünün mutabık kalınan teknik resme veya ölçülere uymaması ya da kusurlu olması durumunda ücretsiz düzeltme veya değişim güvencesi sağlanır.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              7. Hasarlı, Kusurlu Ürünler ve İade Süreci
            </h2>
            <p>
              Taşıma esnasında hasar görmüş veya üretim hatası bulunan ürünlerde, teslim tutanağı veya görsellerle bildirim yapılması halinde ürün ücretsiz olarak düzeltilir veya değiştirilir ve nakliye masrafı <strong>{business.name}</strong> tarafından karşılanır. Kusursuz standart ürünlerin cayma kapsamındaki iadelerinde kargo/ambar bedeli alıcıya aittir. Ayrıntılı bilgi için{' '}
              <a href="/iade-politikasi" style={{ textDecoration: 'underline', fontWeight: 600 }}>İade ve İptal Politikası</a> sayfasını inceleyebilirsiniz.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              8. Uyuşmazlıkların Çözümü
            </h2>
            <p>
              İşbu sözleşmeden doğabilecek uyuşmazlıklarda, ilgili mevzuatla belirlenen parasal sınırlar dâhilinde Alıcı&apos;nın yerleşim yerindeki veya tüketici işleminin yapıldığı yerdeki Tüketici Hakem Heyetleri ile Tüketici Mahkemeleri; ticari alımlarda ise genel hükümler çerçevesinde yetkili mahkeme ve icra daireleri yetkilidir.
            </p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '8px', color: '#0f172a' }}>
              9. Yürürlük ve İletişim
            </h2>
            <p>
              İşbu sözleşme, Alıcı&apos;nın siparişini ve ön bilgilendirme koşullarını onaylamasıyla yürürlüğe girer. Sözleşme ile ilgili tüm talep ve sorularınız için aşağıdaki kanallardan bizimle iletişime geçebilirsiniz:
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
