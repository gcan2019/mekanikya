'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './renovation-gallery.module.css';

export interface RenovationSlide {
  src: string;
  alt: string;
  caption?: string;
}

export interface RenovationGroup {
  code: string;
  title: string;
  slides?: RenovationSlide[];
}

function RenovationGroupCard({ group, eagerFirst }: { group: RenovationGroup; eagerFirst?: boolean }) {
  const slides = group.slides ?? [];
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pendingIndexRef = useRef<number | null>(null);
  const lastSettledRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState('');

  const scrollToSlide = useCallback(
    (targetIdx: number) => {
      const track = trackRef.current;
      if (!track || slides.length === 0) return;
      const normalized = ((targetIdx % slides.length) + slides.length) % slides.length;
      const targetEl = track.children[normalized] as HTMLElement | undefined;
      if (!targetEl) return;

      pendingIndexRef.current = normalized;
      setActiveIndex(normalized);

      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      track.scrollTo({
        left: targetEl.offsetLeft,
        behavior: reduced ? 'auto' : 'smooth',
      });
    },
    [slides.length],
  );

  const stepSlide = useCallback(
    (delta: number) => {
      const base = pendingIndexRef.current ?? activeIndex;
      scrollToSlide(base + delta);
    },
    [activeIndex, scrollToSlide],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track || slides.length <= 1) return;

    const getNearestIndex = () => {
      const width = track.clientWidth || 1;
      return Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / width)));
    };

    const settle = () => {
      const settled = getNearestIndex();
      pendingIndexRef.current = null;
      setActiveIndex(settled);
      if (settled !== lastSettledRef.current) {
        lastSettledRef.current = settled;
        const currentSlide = slides[settled];
        if (currentSlide) {
          setAnnouncement(
            currentSlide.caption
              ? `${group.title} — ${settled + 1} / ${slides.length}: ${currentSlide.caption}`
              : `${group.title} — ${settled + 1} / ${slides.length}`,
          );
        }
      }
    };

    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    const supportsScrollEnd = 'onscrollend' in window;

    const onScroll = () => {
      if (pendingIndexRef.current === null && rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(() => {
          rafRef.current = null;
          const nearest = getNearestIndex();
          setActiveIndex((prev) => (prev === nearest ? prev : nearest));
        });
      }
      if (!supportsScrollEnd) {
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(settle, 140);
      }
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener('scrollend', settle);
    }

    return () => {
      track.removeEventListener('scroll', onScroll);
      if (supportsScrollEnd) {
        track.removeEventListener('scrollend', settle);
      }
      if (debounceTimer) clearTimeout(debounceTimer);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [group.title, slides]);

  if (slides.length === 0) {
    return (
      <div className={styles.card}>
        <div className={styles.placeholderFrame}>
          <span>{group.code} — {group.title}</span>
        </div>
        <div className={styles.captionBar}>
          <span className={styles.groupTitle}>{group.code} — {group.title}</span>
        </div>
      </div>
    );
  }

  const currentSlide = slides[activeIndex] ?? slides[0];
  const hasMultiple = slides.length > 1;

  return (
    <div className={styles.card}>
      <section
        className={styles.carousel}
        aria-roledescription={hasMultiple ? 'carousel' : undefined}
        aria-label={`${group.code} — ${group.title}`}
      >
        {hasMultiple && (
          <div className={styles.controls}>
            <button
              type="button"
              className={styles.navBtn}
              onClick={() => stepSlide(-1)}
              aria-label={`${group.title}: önceki fotoğraf`}
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={styles.navBtn}
              onClick={() => stepSlide(1)}
              aria-label={`${group.title}: sonraki fotoğraf`}
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </div>
        )}

        {hasMultiple && (
          <span className={styles.counter} aria-hidden="true">
            {activeIndex + 1} / {slides.length}
          </span>
        )}

        <div
          ref={trackRef}
          className={styles.track}
          tabIndex={hasMultiple ? 0 : undefined}
          role="group"
          aria-label={`${group.title} fotoğrafları`}
        >
          {slides.map((slide, idx) => (
            <div
              key={slide.src}
              role="group"
              aria-roledescription={hasMultiple ? 'slide' : undefined}
              aria-label={hasMultiple ? `${idx + 1} / ${slides.length}` : undefined}
              className={styles.slide}
              onPointerDown={(e) => {
                pointerStartRef.current = { x: e.clientX, y: e.clientY };
              }}
              onClick={(e) => {
                if (!hasMultiple) return;
                const start = pointerStartRef.current;
                if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 6) return;
                stepSlide(1);
              }}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                className={styles.slideImg}
                loading={eagerFirst && idx === 0 ? 'eager' : 'lazy'}
              />
            </div>
          ))}
        </div>

        {hasMultiple && (
          <>
            <p className={styles.srOnly} role="status" aria-live="polite">
              {announcement}
            </p>
            <nav className={styles.markers} aria-label={`${group.title} fotoğraf seçimi`}>
              {slides.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  className={styles.markerBtn}
                  aria-label={slide.caption ? `${idx + 1}. fotoğrafa git: ${slide.caption}` : `${idx + 1}. fotoğrafa git`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                  onClick={() => scrollToSlide(idx)}
                >
                  <span className={styles.markerDot} aria-hidden="true" />
                </button>
              ))}
            </nav>
          </>
        )}
      </section>

      <div className={styles.captionBar}>
        <span className={styles.groupTitle}>{group.code} — {group.title}</span>
        {currentSlide.caption ? <span className={styles.slideCaption}>{currentSlide.caption}</span> : null}
      </div>
    </div>
  );
}

export default function RenovationGallery({ groups }: { groups: RenovationGroup[] }) {
  return (
    <div className={styles.grid} aria-label="Tadilat uygulama galerisi">
      {groups.map((group, idx) => (
        <RenovationGroupCard key={group.code} group={group} eagerFirst={idx === 0} />
      ))}
    </div>
  );
}
