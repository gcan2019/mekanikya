'use client';

import { useEffect, useState } from 'react';

const measurementId = 'G-KERY2Y4BP1';
const preferenceKey = 'mekanikya.analytics';
const pendingContactKey = 'mekanikya.pending_contact_click';
let enabled = false;

function startAnalytics() {
  if (enabled || location.pathname.startsWith('/yonetim')) return;
  enabled = true;
  if (document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return;
  window.dataLayer ??= [];
  function gtag(..._args: unknown[]) {
    // Google tag reads the arguments object from the queue.
    window.dataLayer!.push(arguments);
  }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.appendChild(script);
}

type AnalyticsParams = Record<string, string | number | boolean | (() => void)>;

declare global {
  interface Window {
    gtag?: (command: 'event', eventName: string, params?: AnalyticsParams) => void;
    dataLayer?: unknown[];
  }
}

function resolveServiceSlug(pathname: string): string {
  const match = pathname.match(/^\/hizmetler\/([^/?#]+)/);
  return match ? match[1] : 'genel';
}

function trackLeadEvent(eventName: string, extra: AnalyticsParams = {}) {
  if (!enabled || !window.gtag || location.pathname.startsWith('/yonetim')) return;
  const pagePath = window.location.pathname;
  const params: AnalyticsParams = {
    event_category: 'lead_contact',
    interaction_type: 'contact_attempt',
    page_path: pagePath,
    page_title: document.title,
    service_slug: resolveServiceSlug(pagePath),
    transport_type: 'beacon',
    ...extra,
  };

  window.gtag('event', eventName, params);
}

export default function ConversionTracker() {
  const [open, setOpen] = useState<boolean | null>(null);
  function choose(accept: boolean) {
    try {
      localStorage.setItem(preferenceKey, accept ? 'yes' : 'no');
    } catch { /* Use this page's choice when storage is blocked. */ }
    setOpen(false);
    if (accept) startAnalytics();
    else {
      try {
        sessionStorage.removeItem(pendingContactKey);
      } catch { /* Ignore storage failures. */ }
      if (enabled) {
        enabled = false;
        Reflect.set(window, 'ga-disable-' + measurementId, true);
        const domains = Array.from(
          new Set([
            '',
            '; Domain=mekanikya.com.tr',
            '; Domain=.mekanikya.com.tr',
            location.hostname ? '; Domain=' + location.hostname : '',
          ]),
        );
        for (const name of ['_ga', '_ga_' + measurementId.slice(2)]) {
          for (const domain of domains) {
            document.cookie = name + '=; Max-Age=0; Path=/' + domain;
          }
        }
        location.reload();
      }
    }
  }
  useEffect(() => {
    if (location.pathname.startsWith('/yonetim')) return;
    let preference = null;
    try { preference = localStorage.getItem(preferenceKey); } catch { /* Ask on this page. */ }
    if (preference === 'yes') {
      startAnalytics();
      if (location.pathname === '/iletisim') {
        try {
          const raw = sessionStorage.getItem(pendingContactKey);
          if (raw) {
            sessionStorage.removeItem(pendingContactKey);
            const pending = JSON.parse(raw) as {
              page_path?: string;
              page_title?: string;
              service_slug?: string;
              ts?: number;
            };
            if (typeof pending.ts === 'number' && Date.now() - pending.ts <= 15000) {
              trackLeadEvent('contact_page_click', {
                link_url: '/iletisim',
                page_path: pending.page_path || '/iletisim',
                page_title: pending.page_title || document.title,
                service_slug: pending.service_slug || 'genel',
              });
            }
          }
        } catch {
          // Ignore malformed or blocked sessionStorage.
        }
      }
    }
    setOpen(preference !== 'yes' && preference !== 'no');
    const handleClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a[href]');
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const href = anchor.getAttribute('href') || '';
      if (!href) return;

      if (href.includes('wa.me/') || href.includes('api.whatsapp.com')) {
        trackLeadEvent('whatsapp_quote_click');
        return;
      }

      if (href.startsWith('tel:')) {
        trackLeadEvent('phone_call_click');
        return;
      }

      try {
        const parsed = new URL(href, window.location.origin);
        if (parsed.origin === window.location.origin && parsed.pathname === '/iletisim') {
          const isSameTabNavigation =
            enabled &&
            window.location.pathname !== '/iletisim' &&
            event.button === 0 &&
            !event.metaKey &&
            !event.ctrlKey &&
            !event.shiftKey &&
            !event.altKey &&
            anchor.target !== '_blank';
          if (isSameTabNavigation) {
            try {
              sessionStorage.setItem(
                pendingContactKey,
                JSON.stringify({
                  page_path: window.location.pathname,
                  page_title: document.title,
                  service_slug: resolveServiceSlug(window.location.pathname),
                  ts: Date.now(),
                }),
              );
            } catch {
              trackLeadEvent('contact_page_click', { link_url: parsed.pathname });
            }
          } else {
            trackLeadEvent('contact_page_click', { link_url: parsed.pathname });
          }
        }
      } catch {
        // Ignore malformed href values.
      }
    };

    const handleFormSubmit = (event: Event) => {
      const custom = event as CustomEvent<{ form_name?: string }>;
      trackLeadEvent('quote_form_submit', {
        interaction_type: 'quote_draft_prepared',
        delivery_status: 'draft_prepared_not_sent',
        form_name: custom.detail?.form_name || 'teklif_formu',
      });
    };

    document.addEventListener('click', handleClick);
    window.addEventListener('mekanikya:quote_form_submit', handleFormSubmit);
    return () => {
      document.removeEventListener('click', handleClick);
      window.removeEventListener('mekanikya:quote_form_submit', handleFormSubmit);
    };
  }, []);

  if (open === null) return null;
  if (!open) return (
    <div
      style={{
        background: '#102334',
        borderTop: '1px solid rgba(255, 255, 255, 0.12)',
        textAlign: 'center',
        padding: '10px 16px 14px',
      }}
    >
      <button
        type="button"
        onClick={() => setOpen(true)}
        style={{
          background: 'transparent',
          color: '#cbd5e1',
          border: '1px solid rgba(203, 213, 225, 0.35)',
          borderRadius: 6,
          padding: '6px 14px',
          fontSize: 13,
          fontFamily: 'inherit',
          cursor: 'pointer',
        }}
      >
        Analitik çerez tercihleri
      </button>
    </div>
  );
  return (
    <>
      <style>{`
        .mekanikya-cookie-banner {
          position: fixed;
          bottom: 16px;
          left: 16px;
          z-index: 10000;
          width: min(400px, calc(100vw - 32px));
          box-sizing: border-box;
          background: #102334;
          color: white;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 6px 24px #0003;
          font-size: 14px;
          line-height: 1.5;
          border: 1px solid rgba(255, 255, 255, 0.14);
        }
        @media (max-width: 640px) {
          .mekanikya-cookie-banner {
            bottom: 78px;
            left: 16px;
            right: 16px;
            width: auto;
          }
        }
      `}</style>
      <aside aria-label="Analitik çerezler" className="mekanikya-cookie-banner">
        <strong>Analitik çerezler</strong>
        <p style={{ margin: '8px 0 14px', color: 'inherit' }}>
          İzin verirseniz ziyaretleri ve teklif taleplerine yönelik etkileşimleri ölçmek için
          Google Analytics kullanacağız. Tercihinizi sayfanın altından değiştirebilirsiniz.
        </p>
        <div style={{ display: 'flex', gap: 10 }}>
          {['Reddet', 'Kabul et'].map(label => (
            <button
              key={label}
              type="button"
              onClick={() => choose(label === 'Kabul et')}
              style={{
                flex: 1,
                padding: 10,
                background: label === 'Kabul et' ? 'white' : 'transparent',
                color: label === 'Kabul et' ? '#102334' : 'white',
                border: '1px solid rgba(255, 255, 255, 0.45)',
                borderRadius: 6,
                fontWeight: 600,
                fontFamily: 'inherit',
                cursor: 'pointer',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </aside>
    </>
  );
}
