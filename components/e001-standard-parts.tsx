'use client';

import { useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { business } from '@/lib/catalog';

export interface StandardPartItem {
  no: string;
  ref: string;
  category: string;
  name: string;
  spec: string;
  unit: string;
  sampleQty: string;
  supplierCandidate: string;
  image: string;
  imageAlt: string;
}

interface Props {
  productCode: string;
  productName: string;
  technicalTitle: string;
  technicalImage: string;
  technicalImageAlt: string;
  calloutNote: string;
  parts: StandardPartItem[];
}

export default function E001StandardParts({
  productCode,
  productName,
  technicalImage,
  technicalImageAlt,
  parts,
}: Props) {
  const [selectedRefs, setSelectedRefs] = useState<string[]>([]);

  function togglePart(ref: string) {
    setSelectedRefs((prev) => (prev.includes(ref) ? prev.filter((item) => item !== ref) : [...prev, ref]));
  }

  const selectedItems = parts.filter((item) => selectedRefs.includes(item.ref));

  const whatsappPartsLink =
    'https://wa.me/' +
    business.whatsapp +
    '?text=' +
    encodeURIComponent(
      selectedItems.length > 0
        ? `Merhaba Mekanikya, ${productCode} ${productName} parça listesinden şu kalemler için teklif almak istiyorum:\n` +
            selectedItems.map((p) => `- ${p.ref}: ${p.name}`).join('\n')
        : `Merhaba Mekanikya, ${productCode} ${productName} standart parçaları hakkında teklif almak istiyorum.`,
    );

  return (
    <section className="wrap" id="parca-listesi" style={{ marginTop: '48px', marginBottom: '48px' }}>
      {/* MISUMI Part List üst gri şerit */}
      <div
        style={{
          background: '#e5e7eb',
          padding: '10px 16px',
          borderBottom: '1px solid #d1d5db',
          marginBottom: '20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1f2937', margin: 0 }}>
          Parça Listesi
        </h2>
        {selectedItems.length > 0 && (
          <a
            href={whatsappPartsLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 12px',
              borderRadius: '4px',
              background: '#16a34a',
              color: '#ffffff',
              fontSize: '0.8rem',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            <MessageCircle size={14} /> Seçili {selectedItems.length} Parça İçin Teklif Al ({selectedItems.map((i) => i.ref).join(', ')}) <ArrowUpRight size={13} />
          </a>
        )}
      </div>

      {/* Sol teknik görünüş + Sağ MISUMI tablo */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
          gap: '24px',
          alignItems: 'start',
        }}
      >
        <div style={{ background: '#ffffff', textAlign: 'center' }}>
          <img
            src={technicalImage}
            alt={technicalImageAlt}
            style={{ width: '100%', height: 'auto', display: 'block', margin: '0 auto' }}
          />
        </div>

        <div style={{ overflowX: 'auto', background: '#ffffff', minWidth: 0 }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              border: '1px solid #d1d5db',
              fontSize: '0.88rem',
              color: '#1f2937',
            }}
          >
            <thead>
              <tr style={{ background: '#f3f4f6', borderBottom: '1px solid #d1d5db', textAlign: 'center' }}>
                <th style={{ padding: '12px 10px', borderRight: '1px solid #e5e7eb', fontWeight: 700, width: '52px' }}>
                  No.
                </th>
                <th style={{ padding: '12px 12px', borderRight: '1px solid #e5e7eb', fontWeight: 700 }}>
                  Parça Adı
                </th>
                <th style={{ padding: '12px 10px', borderRight: '1px solid #e5e7eb', fontWeight: 700, width: '110px' }}>
                  Örnek Görsel
                </th>
                <th style={{ padding: '12px 12px', borderRight: '1px solid #e5e7eb', fontWeight: 700 }}>
                  Mekanikya Parça Kodu
                  <div style={{ fontSize: '0.74rem', fontWeight: 500, color: '#4b5563', marginTop: '2px' }}>
                    (teklif seçimi için koda tıklayın)
                  </div>
                </th>
                <th style={{ padding: '12px 10px', fontWeight: 700, width: '110px' }}>
                  Miktar
                </th>
              </tr>
            </thead>
            <tbody>
              {parts.map((part) => {
                const isSelected = selectedRefs.includes(part.ref);
                const shortNo = String(Number(part.no));
                return (
                  <tr
                    key={part.ref}
                    style={{
                      borderBottom: '1px solid #e5e7eb',
                      background: isSelected ? '#f0fdf4' : '#ffffff',
                    }}
                  >
                    <td style={{ padding: '14px 10px', textAlign: 'center', borderRight: '1px solid #e5e7eb', verticalAlign: 'middle' }}>
                      {shortNo}
                    </td>
                    <td style={{ padding: '14px 12px', textAlign: 'center', borderRight: '1px solid #e5e7eb', verticalAlign: 'middle' }}>
                      <span style={{ color: '#2563eb', fontWeight: 500 }}>{part.name}</span>
                    </td>
                    <td style={{ padding: '10px', textAlign: 'center', borderRight: '1px solid #e5e7eb', verticalAlign: 'middle' }}>
                      <img
                        src={part.image}
                        alt={part.imageAlt}
                        loading="lazy"
                        style={{ width: '72px', height: '58px', objectFit: 'contain', display: 'inline-block', verticalAlign: 'middle' }}
                      />
                    </td>
                    <td style={{ padding: '14px 12px', textAlign: 'center', borderRight: '1px solid #e5e7eb', verticalAlign: 'middle' }}>
                      <button
                        type="button"
                        onClick={() => togglePart(part.ref)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          padding: 0,
                          color: isSelected ? '#15803d' : '#1d4ed8',
                          fontWeight: 600,
                          fontSize: '0.88rem',
                          cursor: 'pointer',
                          textDecoration: 'underline',
                        }}
                      >
                        {part.ref}
                      </button>
                      <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '3px' }}>
                        {isSelected ? '✓ Seçildi' : part.spec}
                      </div>
                    </td>
                    <td style={{ padding: '14px 10px', textAlign: 'center', verticalAlign: 'middle', color: '#374151' }}>
                      {part.sampleQty}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
