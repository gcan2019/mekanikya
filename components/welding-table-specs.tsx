import { Archive, Layers, Move, Wrench } from 'lucide-react';
import styles from './welding-table-specs.module.css';

const specs: [string, string][] = [
  ['Dış ölçüler', '1700 × 1100 × 860 mm'],
  ['Statik taşıma kapasitesi', '~2.000 kg'],
  ['Üst tabla malzemesi', '12 mm kalınlığında ST52 (S355JR) sertifikalı çelik'],
  [
    'Delik sistemi',
    'Ø16 mm (D16) fikstür delikleri · 100 × 100 mm standart ızgara aralığı (talebe göre 50 × 50 mm opsiyonlu)',
  ],
  [
    'İşleme ve delik hassasiyeti',
    'CNC koordinat hassasiyetinde (±0,1 mm) işlenir; tüm delik ağızları alt ve üst yüzeyden pahlıdır, çapak ve kenar ezilmesi yapmaz.',
  ],
  [
    'Tabla kenar taşması',
    'Dört kenardan 60 mm dışa taşmalıdır; kenardan klasik F-işkence bağlamaya uygundur.',
  ],
  [
    'Aksesuar uyumluluğu',
    'Piyasadaki tüm standart yerli ve ithal D16 kilitli pim, eksantrik sıkma ve 90° gönyelerle %100 uyumludur.',
  ],
  [
    'Şasi ve düzlemsellik',
    'Kaynak çarpılmasını önleyen, cıvatalı terazi/düzlük ayarlı 3×3 (9 bölmeli) ağır hizmet çelik ızgara şasi',
  ],
  [
    'Tam donanımlı fiyat',
    '₺82.200 (KDV dahil) — ₺68.500 + KDV (Tam donanımlı iş istasyonu paketi; nakliye bedeli adet ve il/ilçeye göre netleştirilir)',
  ],
];

const includedItems = [
  {
    icon: Archive,
    title: '2 Adet Çekilebilir Cüruf / Talaş Tepsisi',
    desc: 'Tabla altında biriken cüruf ve talaşı kolayca çekip boşaltmak için iki ayrı toplama tepsisi.',
  },
  {
    icon: Layers,
    title: 'Tam Boy Alt Malzeme Rafı',
    desc: 'Profil, aparat, işkence ve el aletlerini düzenli tutan geniş alt depolama alanı.',
  },
  {
    icon: Wrench,
    title: 'Yan Takım Asma Panosu',
    desc: 'Gönye, metre, çekiç, taşlama diskleri ve sıkma aparatlarına anında erişim sağlar.',
  },
  {
    icon: Move,
    title: '4 Adet Seviye Ayarlı Ağır Hizmet Tekerleği',
    desc: 'Atölye içinde kolay konumlandırma ve çalışma sırasında sabit terazi ayarı imkânı.',
  },
];

export default function WeldingTableSpecs() {
  return (
    <section className={`wrap ${styles.section}`} id="teknik-ozellikler" aria-labelledby="specs-heading">
      <div className={styles.header}>
        <p className="overline">TEKNİK ÖZELLİKLER</p>
        <h2 id="specs-heading">Modüler D16 kaynak masası detayları</h2>
        <p>
          Sertifikalı ST52 (S355JR) üst tabla ve CNC koordinat hassasiyetinde (±0,1 mm) işlenmiş Ø16 mm delik düzeniyle hassas fikstürleme ve tekrarlanabilir kaynak işleri için tasarlanmıştır.
        </p>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.specTable}>
          <tbody>
            {specs.map(([label, value]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td>
                  {label === 'Tam donanımlı fiyat' ? <strong>{value}</strong> : value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.includedWrap} id="dahil-donanimlar">
        <div className={styles.header}>
          <p className="overline">PAKETE DAHİL DONANIMLAR</p>
          <h2>Tam donanımlı iş istasyonu içeriği</h2>
        </div>

        <div className={styles.includedGrid}>
          {includedItems.map(({ icon: Icon, title, desc }) => (
            <article className={styles.includedCard} key={title}>
              <span className={styles.iconBox} aria-hidden="true">
                <Icon size={20} />
              </span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>

        <div className={styles.customNote}>
          <strong>Özel ölçü ve nakliye bilgisi:</strong> Farklı bir tabla ölçüsü, <strong>50 × 50 mm</strong> sık ızgara aralığı veya <strong>D28</strong> delik sistemi isterseniz teklifinizi buna göre güncelleyebiliriz. Nakliye bedelini netleştirebilmemiz için kaç adet düşündüğünüzü ve sevkiyatın yapılacağı il / ilçeyi paylaşmanız yeterlidir.
        </div>
      </div>
    </section>
  );
}
