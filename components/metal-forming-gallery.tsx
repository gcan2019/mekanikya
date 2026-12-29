'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export type MetalFormingGalleryItem = {
  src: string;
  alt: string;
  label: string;
  caption: string;
};

export default function MetalFormingGallery({
  title,
  items,
}: {
  title: string;
  items: MetalFormingGalleryItem[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!items || items.length === 0) return null;

  const current = items[activeIndex] ?? items[0];

  if (items.length === 1) {
    return (
      <figure className="catalog-photo">
        <img src={current.src} alt={current.alt || title} width={1200} height={900} loading="eager" />
        {current.caption && <figcaption>{current.caption}</figcaption>}
      </figure>
    );
  }

  const prev = () => setActiveIndex((idx) => (idx - 1 + items.length) % items.length);
  const next = () => setActiveIndex((idx) => (idx + 1) % items.length);

  return (
    <div className="product-gallery-shell">
      <figure className="catalog-photo" style={{ position: 'relative', margin: 0 }}>
        <img
          src={current.src}
          alt={current.alt || title}
          width={1200}
          height={900}
          loading={activeIndex === 0 ? 'eager' : 'lazy'}
          onClick={next}
          title="Görseli değiştirmek için tıklayın"
          style={{ cursor: 'pointer' }}
        />
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            padding: '3px 9px',
            borderRadius: '999px',
            background: 'rgba(18, 45, 64, 0.82)',
            border: '1px solid rgba(255, 255, 255, 0.5)',
            color: '#ffffff',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.03em',
            pointerEvents: 'none',
          }}
        >
          {activeIndex + 1} / {items.length}
        </span>
        <button
          type="button"
          onClick={prev}
          aria-label="Önceki görsel"
          style={{
            position: 'absolute',
            left: '10px',
            top: '45%',
            transform: 'translateY(-50%)',
            width: '36px',
            height: '36px',
            borderRadius: '999px',
            border: '1px solid #d0dbe3',
            background: 'rgba(255,255,255,0.92)',
            color: '#122d40',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 2px 6px rgba(18,45,64,0.12)',
          }}
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Sonraki görsel"
          style={{
            position: 'absolute',
            right: '10px',
            top: '45%',
            transform: 'translateY(-50%)',
            width: '36px',
            height: '36px',
            borderRadius: '999px',
            border: '1px solid #d0dbe3',
            background: 'rgba(255,255,255,0.92)',
            color: '#122d40',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 2px 6px rgba(18,45,64,0.12)',
          }}
        >
          <ChevronRight size={18} />
        </button>
        {current.caption && <figcaption>{current.caption}</figcaption>}
      </figure>

      <div
        role="tablist"
        aria-label="Ürün görsel galerisi"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(105px, 1fr))',
          gap: '10px',
          marginTop: '12px',
        }}
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(idx)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'stretch',
                gap: '6px',
                padding: '6px',
                background: '#ffffff',
                border: isActive ? '2px solid #c64823' : '1px solid #d0dbe3',
                borderRadius: '6px',
                cursor: 'pointer',
                textAlign: 'left',
                boxShadow: isActive ? '0 2px 8px rgba(198,72,35,0.15)' : 'none',
                transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
              }}
            >
              <div
                style={{
                  width: '100%',
                  aspectRatio: '4 / 3',
                  overflow: 'hidden',
                  borderRadius: '4px',
                  background: '#f8fafc',
                }}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                />
              </div>
              <span
                style={{
                  fontSize: '11.5px',
                  fontWeight: isActive ? 700 : 600,
                  color: isActive ? '#c64823' : '#122d40',
                  lineHeight: 1.25,
                }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
