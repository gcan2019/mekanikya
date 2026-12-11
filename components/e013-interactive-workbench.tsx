'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, MessageCircle, NotebookPen, X } from 'lucide-react';

export interface E013ProjectNote {
  id: string;
  badge: string;
  title: string;
  summary: string;
  specHighlight: string;
  image?: string;
  imageAlt?: string;
  badgePos: { left: number; top: number };
  targetPos: { x: number; y: number };
}

export interface E013SizeOption {
  code: string;
  dimensions: string;
  label: string;
  price?: number;
  displayPrice: string;
  note: string;
}

interface HeroProps {
  image: string;
  imageAlt: string;
  notes: E013ProjectNote[];
}

export function E013HeroWithProjectNotes({ image, imageAlt, notes }: HeroProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeNote = notes.find((note) => note.id === activeId) ?? null;

  useEffect(() => {
    if (!activeId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeId]);

  return (
    <figure
      style={{
        margin: 0,
        background: '#ffffff',
        border: '1px solid #d0dbe3',
        borderRadius: '8px',
        padding: '12px',
      }}
    >
      <div style={{ position: 'relative', width: '100%', overflow: 'hidden', borderRadius: '6px' }}>
        <img
          src={image}
          alt={imageAlt}
          style={{ width: '100%', height: 'auto', display: 'block', userSelect: 'none' }}
        />

        {/* SVG leader lines & clickable Project Note hotspots */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
          }}
        >
          {notes.map((note) => {
            const isSelected = note.id === activeId;
            return (
              <g key={note.id}>
                <line
                  x1={note.badgePos.left}
                  y1={note.badgePos.top}
                  x2={note.targetPos.x}
                  y2={note.targetPos.y}
                  stroke={isSelected ? '#c2410c' : '#ea580c'}
                  strokeWidth={isSelected ? 0.55 : 0.42}
                  strokeDasharray={isSelected ? undefined : '1.1 0.8'}
                />
                <circle
                  cx={note.targetPos.x}
                  cy={note.targetPos.y}
                  r={isSelected ? 1.35 : 1.05}
                  fill={isSelected ? '#c2410c' : '#ea580c'}
                  stroke="#ffffff"
                  strokeWidth={0.4}
                />
              </g>
            );
          })}
        </svg>

        {notes.map((note) => {
          const isSelected = note.id === activeId;
          return (
            <button
              key={note.id}
              type="button"
              onClick={() => setActiveId((prev) => (prev === note.id ? null : note.id))}
              aria-expanded={isSelected}
              aria-controls={`project-note-panel-${note.id}`}
              style={{
                position: 'absolute',
                left: `${note.badgePos.left}%`,
                top: `${note.badgePos.top}%`,
                transform: 'translate(-50%, -50%)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '5px 9px',
                borderRadius: '4px',
                border: isSelected ? '1.5px solid #c2410c' : '1px solid #d0dbe3',
                background: isSelected ? '#fff7ed' : 'rgba(255, 255, 255, 0.96)',
                color: '#c2410c',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.02em',
                cursor: 'pointer',
                boxShadow: isSelected
                  ? '0 4px 12px rgba(194, 65, 12, 0.22)'
                  : '0 2px 6px rgba(18, 45, 64, 0.14)',
                whiteSpace: 'nowrap',
                zIndex: isSelected ? 15 : 10,
                transition: 'transform 120ms ease, box-shadow 120ms ease',
              }}
            >
              <NotebookPen size={13} strokeWidth={2.2} />
              <span>{note.badge}</span>
            </button>
          );
        })}
      </div>

      {/* Detail card rendered cleanly below the image so all hotspots remain unobstructed */}
      {activeNote && (
        <div
          id={`project-note-panel-${activeNote.id}`}
          role="region"
          aria-label={`${activeNote.badge}: ${activeNote.title}`}
          style={{
            marginTop: '12px',
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            borderTop: '3px solid #ea580c',
            borderRadius: '8px',
            boxShadow: '0 6px 18px rgba(15, 23, 42, 0.08)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              padding: '10px 12px',
              background: '#f8fafc',
              borderBottom: '1px solid #e2e8f0',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span
                style={{
                  color: '#ea580c',
                  fontWeight: 800,
                  fontSize: '0.72rem',
                  letterSpacing: '0.04em',
                }}
              >
                {activeNote.badge}
              </span>
              <strong style={{ color: '#122d40', fontSize: '0.9rem' }}>{activeNote.title}</strong>
            </div>
            <button
              type="button"
              onClick={() => setActiveId(null)}
              aria-label="Proje notunu kapat"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '24px',
                height: '24px',
                borderRadius: '999px',
                border: '1px solid #cbd5e1',
                background: '#1e293b',
                color: '#ffffff',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <X size={14} />
            </button>
          </div>

          <div style={{ padding: '12px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            {activeNote.image && (
              <img
                src={activeNote.image}
                alt={activeNote.imageAlt ?? activeNote.title}
                style={{
                  width: '68px',
                  height: '68px',
                  objectFit: 'contain',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '6px',
                  padding: '4px',
                  flexShrink: 0,
                }}
              />
            )}
            <div style={{ fontSize: '0.84rem', color: '#334155', lineHeight: 1.5 }}>
              <p style={{ margin: '0 0 8px' }}>{activeNote.summary}</p>
              <span
                style={{
                  display: 'inline-block',
                  padding: '3px 8px',
                  borderRadius: '4px',
                  background: '#fff7ed',
                  border: '1px solid #fed7aa',
                  color: '#9a3412',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                }}
              >
                {activeNote.specHighlight}
              </span>
            </div>
          </div>
        </div>
      )}

      <figcaption
        style={{
          marginTop: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px',
          fontSize: '0.78rem',
          color: '#475569',
        }}
      >
        <span>
          Mühendislik detaylarını görmek için görseldeki turuncu <strong>Proje Notu</strong> etiketlerine tıklayın.
        </span>
        {activeNote && (
          <button
            type="button"
            onClick={() => setActiveId(null)}
            style={{
              background: 'none',
              border: 'none',
              color: '#c2410c',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              padding: 0,
            }}
          >
            Notu kapat
          </button>
        )}
      </figcaption>
    </figure>
  );
}

interface SelectorProps {
  productLabel: string;
  sizeOptions: E013SizeOption[];
  defaultCode?: string;
  leadTime?: string;
  fxUpdatedDate?: string;
  whatsapp: string;
  phone: string;
  phoneDisplay: string;
}

export function E013SizeAndQuoteSelector({
  productLabel,
  sizeOptions,
  defaultCode,
  leadTime = '7–10 İş Günü İçinde Teslimat',
  fxUpdatedDate,
  whatsapp,
  phone,
  phoneDisplay,
}: SelectorProps) {
  const [selectedCode, setSelectedCode] = useState<string>(
    defaultCode ?? sizeOptions[2]?.code ?? sizeOptions[0]?.code ?? 'E013-03',
  );

  const activeSize = sizeOptions.find((item) => item.code === selectedCode) ?? sizeOptions[0];

  const whatsappMessage = `Merhaba Mekanikya, ${activeSize.code} (${activeSize.dimensions} — ${productLabel}, ${activeSize.displayPrice}) için sipariş / teklif ve üretim süresi hakkında bilgi almak istiyorum.`;

  return (
    <div style={{ marginTop: '18px' }}>
      {/* Google Shopping & Merchant uyumlu görünür fiyat kartı */}
      <div
        className="product-pricing-card"
        style={{
          margin: '0 0 14px',
          padding: '14px 16px',
          background: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: '8px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '1.4rem', fontWeight: 700, color: '#0f172a' }}>
            {activeSize.displayPrice}
          </span>
          <span style={{ fontSize: '0.84rem', color: '#64748b' }}>
            (KDV hariç · {activeSize.code})
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            gap: '14px',
            marginTop: '8px',
            fontSize: '0.84rem',
            color: '#166534',
            fontWeight: 500,
            flexWrap: 'wrap',
          }}
        >
          <span>✓ {leadTime}</span>
          <span>✓ Anlaşmalı kargo ile adrese teslim</span>
        </div>
        {fxUpdatedDate && (
          <p style={{ margin: '6px 0 0', fontSize: '0.74rem', color: '#64748b' }}>
            Fiyatlar haftalık güncel döviz kuruna göre otomatik yenilenir (Son güncelleme: {fxUpdatedDate}).
          </p>
        )}
      </div>

      <div
        style={{
          padding: '14px 16px',
          background: '#f8fafc',
          border: '1px solid #d0dbe3',
          borderRadius: '8px',
          marginBottom: '14px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '8px',
            marginBottom: '10px',
          }}
        >
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#122d40' }}>
            Ölçü Seçimi (G × D × Y · mm)
          </span>
          <span
            style={{
              fontSize: '0.78rem',
              fontWeight: 700,
              color: '#0f172a',
              background: '#e2e8f0',
              padding: '3px 9px',
              borderRadius: '999px',
            }}
          >
            Seçili Kod: {activeSize.code}
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
            gap: '8px',
          }}
        >
          {sizeOptions.map((option) => {
            const isActive = option.code === activeSize.code;
            return (
              <button
                key={option.code}
                type="button"
                onClick={() => setSelectedCode(option.code)}
                aria-pressed={isActive}
                style={{
                  textAlign: 'left',
                  padding: '8px 10px',
                  borderRadius: '6px',
                  border: isActive ? '1.5px solid #122d40' : '1px solid #cbd5e1',
                  background: isActive ? '#122d40' : '#ffffff',
                  color: isActive ? '#ffffff' : '#1e293b',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px',
                  transition: 'all 120ms ease',
                }}
              >
                <span style={{ fontSize: '0.78rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  {isActive && <Check size={13} />}
                  {option.dimensions}
                </span>
                <span style={{ fontSize: '0.7rem', opacity: isActive ? 0.88 : 0.72 }}>
                  {option.code} · {option.displayPrice}
                </span>
              </button>
            );
          })}
        </div>

        <p style={{ margin: '10px 0 0', fontSize: '0.8rem', color: '#475569', lineHeight: 1.45 }}>
          <strong>{activeSize.code}:</strong> {activeSize.note}
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <a
          href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            background: '#16a34a',
            color: '#ffffff',
            fontWeight: 600,
            fontSize: '1rem',
            padding: '13px 20px',
            borderRadius: '8px',
            textDecoration: 'none',
            boxShadow: '0 2px 4px rgba(22, 163, 74, 0.25)',
          }}
        >
          <MessageCircle size={20} /> {activeSize.code} İçin WhatsApp&apos;tan Sipariş / Teklif Al
        </a>
        <a className="cta" href="#teklif" style={{ margin: 0, textAlign: 'center', justifyContent: 'center' }}>
          Ölçü Paylaşın / Teklif Formu <ArrowUpRight size={20} />
        </a>
      </div>

      <a className="product-phone" href={'tel:' + phone} style={{ marginTop: '12px' }}>
        Hızlı Bilgi Hattı: {phoneDisplay}
      </a>
    </div>
  );
}
