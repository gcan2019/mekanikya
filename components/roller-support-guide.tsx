export const rollerSupportTitle = '2 Metre Şerit Testere / Profil Dayama Sehpası';
export const rollerSupportDescription =
  'Şerit testere ve profil kesimi için yüksekliği ayarlanabilir 2 metre rulolu destek ve boy dayama sehpası.';

export default function RollerSupportGuide({ whatsapp }: { whatsapp: string }) {
  const inquiry = (variant: string) =>
    `https://wa.me/${whatsapp}?text=${encodeURIComponent(
      `Merhaba Mekanikya, ${rollerSupportTitle} için ${variant} seçeneğiyle ilgileniyorum. Testere çalışma yüksekliği: … Profil / boru kesiti: … Adet ve il/ilçe: …`,
    )}`;

  return (
    <main id="main">
      <div className="wrap product-breadcrumb">
        <a href="/">Ana Sayfa</a>
        <span>/</span>
        <a href="/urunler">Ürünlerimiz</a>
        <span>/</span>
        <span>Rulolu dayama sehpası</span>
      </div>

      <section className="page-banner wrap">
        <p className="overline">PROFİL KESİMİ VE MALZEME DESTEĞİ</p>
        <h1>{rollerSupportTitle}</h1>
        <p>
          Uzun profil ve boruları şerit testerenin girişinde veya çıkışında sarkmadan desteklemek için 2 metre rulolu sehpa.
          Testere tablası yüksekliğinize ve malzeme kesitinize göre standart rulolu veya boy stoperli olarak üretilir.
        </p>
        <div style={{ marginTop: '18px' }}>
          <a className="cta" href={inquiry('teknik değerlendirme ve fiyat')} target="_blank" rel="noopener noreferrer">
            WhatsApp ile ölçü paylaş ve teklif al
          </a>
        </div>
      </section>

      <section className="wrap equipment-info" id="secenekler" style={{ paddingBottom: '65px' }}>
        <div className="section-head">
          <p className="overline">YAPILANDIRMA SEÇENEKLERİ</p>
          <h2>Standart rulolu destek veya boy dayamalı sistem.</h2>
        </div>
        <div className="roller-criteria">
          <article>
            <span className="roller-criterion-number">01</span>
            <div>
              <h3>Standart rulolu destek sehpası (2 metre)</h3>
              <p>
                Profil ve borunun kesim sırasında dengeli ilerletilmesi için yüksekliği ayarlanabilir ayaklı, çelik rulolu 2 metre
                taşıyıcı gövde.
              </p>
              <a className="text-link" href={inquiry('standart rulolu destek')} target="_blank" rel="noopener noreferrer">
                Bu seçenek için WhatsApp&apos;tan yazın →
              </a>
            </div>
          </article>
          <article>
            <span className="roller-criterion-number">02</span>
            <div>
              <h3>Ölçü şeritli ve devirmeli boy dayamalı sehpa</h3>
              <p>
                Rulolu gövdeye ek olarak tekrarlı seri kesimlerde hızlı boy sabitlemek için kilitlenebilir devirmeli stoper ve ölçü
                cetveli düzeni.
              </p>
              <a className="text-link" href={inquiry('boy dayamalı destek')} target="_blank" rel="noopener noreferrer">
                Boy dayamalı seçenek için yazın →
              </a>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
