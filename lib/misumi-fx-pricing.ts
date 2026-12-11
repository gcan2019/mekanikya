import { env } from 'cloudflare:workers';
import type { E013SizeOption } from '@/components/e013-interactive-workbench';
import type { SimilarProductCard } from '@/components/similar-products-strip';

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export type FxCurrency = 'INR' | 'SGD' | 'USD';

const FALLBACK_RATES: Record<FxCurrency, number> = {
  INR: 0.548442,
  SGD: 39.350846,
  USD: 43.8,
};

export interface MisumiPriceSchedule {
  currency: FxCurrency;
  /** Exact MISUMI unit prices per size tier (01..05) from the saved MISUMI pages */
  tiers: number[];
}

export const MISUMI_PRICE_SCHEDULES: Record<string, MisumiPriceSchedule> = {
  // Folder 1: in.misumi-ec.com/vona2/detail/223011391686/ (INR)
  'calisma-tezgahi': {
    currency: 'INR',
    tiers: [46029, 53680, 58049, 67014, 74994],
  },
  // Folder 2: sg.misumi-ec.com/vona2/detail/223300152569/ (SGD)
  'tekerlekli-calisma-tezgahi': {
    currency: 'SGD',
    tiers: [1010.4, 1142.9, 1273.8, 1428.5, 1709.3],
  },
  // E012: İstiflenebilir metal taşıma kasası (USD referans serisi)
  'istiflenebilir-metal-tasima-kasasi': {
    currency: 'USD',
    tiers: [501.16, 577.17, 655.05, 717.19],
  },
};

export interface FxRatesSnapshot {
  rates: Record<FxCurrency, number>;
  updatedAt: string;
  formattedDate: string;
}

function roundTo10(value: number): number {
  return Math.round(value / 10) * 10;
}

export function formatTry(amount: number): string {
  const formatted = new Intl.NumberFormat('tr-TR', {
    maximumFractionDigits: 0,
  }).format(amount);
  return `${formatted} TL`;
}

function formatTrDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

async function getWeeklyRateForCurrency(currency: FxCurrency): Promise<{ rate: number; updatedAt: string }> {
  const pair = `${currency}_TRY`;
  const db = (env as { DB?: D1Database } | undefined)?.DB;
  const now = Date.now();

  if (db) {
    try {
      await db
        .prepare(
          'CREATE TABLE IF NOT EXISTS fx_rates (pair TEXT PRIMARY KEY, rate REAL NOT NULL, updated_at TEXT NOT NULL)',
        )
        .run();

      const existing = await db
        .prepare('SELECT rate, updated_at FROM fx_rates WHERE pair = ?')
        .bind(pair)
        .first<{ rate: number; updated_at: string }>();

      if (existing && Number.isFinite(existing.rate) && existing.rate > 0) {
        const ageMs = now - Date.parse(existing.updated_at);
        if (Number.isFinite(ageMs) && ageMs >= 0 && ageMs < SEVEN_DAYS_MS) {
          return { rate: existing.rate, updatedAt: existing.updated_at };
        }
      }
    } catch {
      // D1 okuma başarısızsa canlı kur çekmeye devam et
    }
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(`https://open.er-api.com/v6/latest/${currency}`, {
      cache: 'no-store',
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.ok) {
      const data = (await res.json()) as { rates?: { TRY?: number } };
      const liveRate = data?.rates?.TRY;
      if (typeof liveRate === 'number' && Number.isFinite(liveRate) && liveRate > 0) {
        const updatedAt = new Date().toISOString();
        if (db) {
          try {
            await db
              .prepare('INSERT OR REPLACE INTO fx_rates (pair, rate, updated_at) VALUES (?, ?, ?)')
              .bind(pair, liveRate, updatedAt)
              .run();
          } catch {
            // D1 yazma hatası canlı yanıtı engellemesin
          }
        }
        return { rate: liveRate, updatedAt };
      }
    }
  } catch {
    // Ağ zaman aşımı durumunda fallback kur kullan
  }

  return { rate: FALLBACK_RATES[currency], updatedAt: new Date().toISOString() };
}

export async function getWeeklyMisumiFxRates(): Promise<FxRatesSnapshot> {
  const [inr, sgd, usd] = await Promise.all([
    getWeeklyRateForCurrency('INR'),
    getWeeklyRateForCurrency('SGD'),
    getWeeklyRateForCurrency('USD'),
  ]);
  const updatedAt = inr.updatedAt || sgd.updatedAt || usd.updatedAt;
  return {
    rates: {
      INR: inr.rate,
      SGD: sgd.rate,
      USD: usd.rate,
    },
    updatedAt,
    formattedDate: formatTrDate(updatedAt),
  };
}

export function computeMisumiTryPrice(
  productId: string,
  rates: Record<FxCurrency, number>,
  tierIndex = 0,
): number {
  const schedule = MISUMI_PRICE_SCHEDULES[productId] ?? MISUMI_PRICE_SCHEDULES['calisma-tezgahi'];
  const foreignPrice = schedule.tiers[tierIndex] ?? schedule.tiers[0];
  const rate = rates[schedule.currency] ?? FALLBACK_RATES[schedule.currency];
  return roundTo10(foreignPrice * rate);
}

export function applyFxToSizeOptions(
  productId: string,
  options: E013SizeOption[],
  rates: Record<FxCurrency, number>,
): E013SizeOption[] {
  return options.map((opt, idx) => {
    if (opt.code.endsWith('ÖZEL')) return opt;
    const price = computeMisumiTryPrice(productId, rates, idx);
    return {
      ...opt,
      price,
      displayPrice: formatTry(price),
    };
  });
}

export function applyFxToSimilarProducts(
  items: SimilarProductCard[],
  rates: Record<FxCurrency, number>,
): SimilarProductCard[] {
  return items.map((item) => {
    if (!(item.id in MISUMI_PRICE_SCHEDULES)) return item;
    const price = computeMisumiTryPrice(item.id, rates, 0);
    return {
      ...item,
      priceFrom: formatTry(price),
    };
  });
}
