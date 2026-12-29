'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { VerifiedGalleryItem } from '@/lib/verified-product-images';
import styles from './product-card-gallery.module.css';

export default function ProductCardGallery({
  title,
  items,
}: {
  title: string;
  items: VerifiedGalleryItem[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [announced, setAnnounced] = useState('');

  if (!items || items.length === 0) return null;

  const current = items[activeIndex] ?? items[0];

  const goTo = (idx: number) => {
    const nextIdx = ((idx % items.length) + items.length) % items.length;
    setActiveIndex(nextIdx);
    const nextItem = items[nextIdx];
    if (nextItem) {
      setAnnounced(`${title} — ${nextIdx + 1} / ${items.length}: ${nextItem.label}`);
    }
  };

  return (
    <figure className={styles.figure} aria-roledescription="carousel" aria-label={`${title} görselleri`}>
      <button
        type="button"
        className={styles.imageBtn}
        onClick={() => goTo(activeIndex + 1)}
        aria-label={`${title}: sonraki görsele geç (${activeIndex + 1} / ${items.length})`}
        title="Görseli değiştirmek için tıklayın"
      >
        <img
          src={current.src}
          alt={current.alt || title}
          width={1200}
          height={900}
          loading="lazy"
          className={styles.img}
        />
      </button>

      <span className={styles.counter} aria-hidden="true">
        {activeIndex + 1} / {items.length}
      </span>

      <button
        type="button"
        className={`${styles.navBtn} ${styles.navBtnPrev}`}
        onClick={() => goTo(activeIndex - 1)}
        aria-label={`${title}: önceki görsel`}
      >
        <ChevronLeft size={17} aria-hidden="true" />
      </button>

      <button
        type="button"
        className={`${styles.navBtn} ${styles.navBtnNext}`}
        onClick={() => goTo(activeIndex + 1)}
        aria-label={`${title}: sonraki görsel`}
      >
        <ChevronRight size={17} aria-hidden="true" />
      </button>

      <div className={styles.markers} role="group" aria-label={`${title} görsel seçimi`}>
        {items.map((item, idx) => (
          <button
            key={item.src}
            type="button"
            className={styles.markerBtn}
            aria-label={`${idx + 1}. görsele git: ${item.label}`}
            aria-current={idx === activeIndex ? 'true' : undefined}
            onClick={() => goTo(idx)}
          >
            <span className={styles.markerDot} aria-hidden="true" />
          </button>
        ))}
      </div>

      <figcaption className={styles.captionBadge}>
        {activeIndex === 0 ? 'Mekanikya örnek ürün düzeni' : 'Örnek atölye düzeni (referans)'}
      </figcaption>

      <p className={styles.srOnly} role="status" aria-live="polite">
        {announced}
      </p>
    </figure>
  );
}
