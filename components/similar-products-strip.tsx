import { Truck } from 'lucide-react';

export interface SimilarProductCard {
  id: string;
  code: string;
  title: string;
  href: string;
  image: string;
  imageAlt: string;
  brand: string;
  priceFrom: string;
  leadTime: string;
}

interface Props {
  currentId: string;
  items: SimilarProductCard[];
}

export default function SimilarProductsStrip({ currentId, items }: Props) {
  return (
    <section className="wrap" id="benzer-urunler" style={{ marginTop: '48px', marginBottom: '24px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '16px',
        }}
      >
        <span style={{ width: '4px', height: '22px', background: '#122d40', borderRadius: '2px', display: 'inline-block' }} />
        <h2 style={{ fontSize: 'clamp(1.2rem, 1.8vw, 1.45rem)', color: '#122d40', margin: 0, fontWeight: 700 }}>
          Benzer Ürünler
        </h2>
      </div>

      <div
        style={{
          overflowX: 'auto',
          border: '1px solid #d1d5db',
          borderRadius: '6px',
          background: '#ffffff',
        }}
      >
        <table
          style={{
            width: '100%',
            minWidth: '720px',
            borderCollapse: 'collapse',
            tableLayout: 'fixed',
            fontSize: '0.86rem',
          }}
        >
          <tbody>
            {/* Üst satır: Mevcut ürün etiketi + görsel + başlık */}
            <tr>
              {items.map((item) => {
                const isCurrent = item.id === currentId;
                return (
                  <td
                    key={item.id}
                    style={{
                      verticalAlign: 'top',
                      padding: '14px 12px',
                      borderRight: '1px solid #e5e7eb',
                      borderBottom: '1px solid #e5e7eb',
                      background: isCurrent ? '#f8fafc' : '#ffffff',
                    }}
                  >
                    <div style={{ minHeight: '26px', marginBottom: '8px' }}>
                      {isCurrent && (
                        <span
                          style={{
                            display: 'inline-block',
                            padding: '2px 8px',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            color: '#1e293b',
                            background: '#ffffff',
                            border: '1px solid #94a3b8',
                            borderRadius: '3px',
                          }}
                        >
                          Mevcut Ürün
                        </span>
                      )}
                    </div>

                    <a
                      href={item.href}
                      style={{
                        display: 'block',
                        textDecoration: 'none',
                        color: isCurrent ? '#0f172a' : '#1d4ed8',
                      }}
                    >
                      <div
                        style={{
                          height: '130px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: '10px',
                          background: '#ffffff',
                          borderRadius: '4px',
                          padding: '6px',
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
                        />
                      </div>
                      <strong
                        style={{
                          display: 'block',
                          fontSize: '0.88rem',
                          lineHeight: 1.38,
                          fontWeight: 700,
                        }}
                      >
                        {item.title}
                      </strong>
                    </a>
                  </td>
                );
              })}
            </tr>

            {/* Seri / Marka satırı */}
            <tr>
              {items.map((item) => {
                const isCurrent = item.id === currentId;
                return (
                  <td
                    key={item.id}
                    style={{
                      padding: '10px 12px',
                      borderRight: '1px solid #e5e7eb',
                      borderBottom: '1px solid #e5e7eb',
                      background: isCurrent ? '#f1f5f9' : '#f8fafc',
                      color: '#334155',
                      fontSize: '0.8rem',
                    }}
                  >
                    <span style={{ color: '#64748b', display: 'block', fontSize: '0.72rem' }}>Seri / Marka</span>
                    <strong>{item.brand}</strong>
                  </td>
                );
              })}
            </tr>

            {/* Başlangıç fiyatı satırı */}
            <tr>
              {items.map((item) => {
                const isCurrent = item.id === currentId;
                return (
                  <td
                    key={item.id}
                    style={{
                      padding: '10px 12px',
                      borderRight: '1px solid #e5e7eb',
                      borderBottom: '1px solid #e5e7eb',
                      background: isCurrent ? '#f8fafc' : '#ffffff',
                      color: '#0f172a',
                    }}
                  >
                    <span style={{ color: '#64748b', display: 'block', fontSize: '0.72rem' }}>
                      {item.priceFrom === 'Özel teklif' ? 'Fiyatlandırma' : 'Başlangıç Fiyatı'}
                    </span>
                    <strong style={{ fontSize: '0.94rem' }}>{item.priceFrom}</strong>
                  </td>
                );
              })}
            </tr>

            {/* Teslim süresi satırı */}
            <tr>
              {items.map((item) => {
                const isCurrent = item.id === currentId;
                return (
                  <td
                    key={item.id}
                    style={{
                      padding: '10px 12px',
                      borderRight: '1px solid #e5e7eb',
                      background: isCurrent ? '#f1f5f9' : '#f8fafc',
                      color: '#334155',
                      fontSize: '0.82rem',
                    }}
                  >
                    <span style={{ color: '#64748b', display: 'block', fontSize: '0.72rem', marginBottom: '2px' }}>
                      Teslimat Süresi
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontWeight: 600 }}>
                      <Truck size={15} color="#475569" /> {item.leadTime}
                    </span>
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
