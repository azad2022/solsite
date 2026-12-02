import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

const read = (path: string) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const header = read('src/components/Header.tsx');
const app = read('src/App.tsx');
const ticker = read('src/components/MarketTicker.tsx');
const tickerService = read('src/utils/memeTickerService.ts');
const hero = read('src/components/HomeExperience.tsx');
const styles = read('src/index.css');

test('live market ticker is centered in the homepage and removed from the global header', () => {
  assert.ok(hero.includes("import { MarketTicker } from './MarketTicker';"));
  assert.equal((hero.match(/<MarketTicker\s*\/>/g) || []).length, 1);
  assert.equal(header.includes('MarketTicker'), false, 'The global header must stay focused on navigation.');
  assert.equal(app.includes('<MarketTicker />'), false, 'The ticker must be mounted only inside the homepage.');
  assert.equal(app.includes('<MemeTicker />'), false, 'Legacy no-op ticker must not be mounted.');
});

test('market ticker uses the public Supabase feed, authentic coin logos and never invents missing prices', () => {
  assert.ok(ticker.includes('fetchMemeTickerFeed()'));
  assert.ok(tickerService.includes("const FUNCTION_NAME = 'meme-price-ticker';"));
  assert.ok(ticker.includes('solmint_market_ticker_feed_v1'));
  assert.ok(ticker.includes("!LOCAL_LOGOS[symbol]"));
  assert.ok(ticker.includes("USDC: '/assets/crypto/usdc.svg'"));
  assert.ok(ticker.includes("USDT: '/assets/crypto/usdt.svg'"));
  assert.ok(ticker.includes('aria-label="قیمت لحظه‌ای رمزارزها"'));
  assert.ok(ticker.includes('solmint-market-item__logo'));
  assert.ok(ticker.includes("if (!Number.isFinite(value) || value <= 0) return '—';"));
  assert.ok(ticker.includes("hasLivePrice ? 'قیمت‌های به‌روز بازار' : 'در انتظار دادهٔ قیمت'"));
  assert.ok(ticker.includes("const FALLBACK_SYMBOLS = ['BTC', 'ETH', 'SOL'"));
  assert.ok(ticker.includes('priceUsd: null'));
  assert.ok(ticker.includes('function formatUsd(value: number | null)'));
  assert.ok(ticker.includes("return '$' + value.toLocaleString('en-US'"));
});

test('home hero leads with a clear payment proposition and customer-facing payment UI', () => {
  assert.equal((hero.match(/<h1\b/g) || []).length, 1);
  assert.ok(hero.includes('درگاه پرداخت رمزارزی'));
  assert.ok(hero.includes('برای کسب‌وکار شما'));
  assert.ok(hero.includes('Solmint Pay'));
  assert.ok(hero.includes('برای مشتری ارسال کنید'));
  assert.doesNotMatch(hero, /نمای مفهومی|مبلغ نمونه|نه تراکنش واقعی/);
});

test('homepage motion is CSS-based, responsive and disabled for reduced-motion users', () => {
  for (const token of ['sm:grid-cols', 'lg:grid-cols', 'min-w-0', 'overflow-hidden']) {
    assert.ok(hero.includes(token), 'Missing responsive layout constraint: ' + token);
  }
  assert.ok(styles.includes('@keyframes solmintPaymentCardFloat'));
  assert.ok(styles.includes('@keyframes solmintSceneAura'));
  assert.ok(styles.includes('@media (prefers-reduced-motion: reduce)'));
  assert.ok(styles.includes('.solmint-3d-payment-card'));
  assert.ok(styles.includes('perspective: 1250px'));
  assert.ok(styles.includes('.solmint-market-track.is-moving'));
  assert.ok(styles.includes('@keyframes solmintMarketMarquee'));
  assert.ok(styles.includes('.solmint-3d-coin'));
  assert.ok(styles.includes('.solmint-footer__badges'));
});
") === false, 'Ticker must never fabricate a price string.');
});

test('home hero leads with a clear payment proposition and customer-facing payment UI', () => {
  assert.equal((hero.match(/<h1\b/g) || []).length, 1);
  assert.ok(hero.includes('درگاه پرداخت رمزارزی'));
  assert.ok(hero.includes('برای کسب‌وکار شما'));
  assert.ok(hero.includes('Solmint Pay'));
  assert.ok(hero.includes('برای مشتری ارسال کنید'));
  assert.doesNotMatch(hero, /نمای مفهومی|مبلغ نمونه|نه تراکنش واقعی/);
});

test('homepage motion is CSS-based, responsive and disabled for reduced-motion users', () => {
  for (const token of ['sm:grid-cols', 'lg:grid-cols', 'min-w-0', 'overflow-hidden']) {
    assert.ok(hero.includes(token), 'Missing responsive layout constraint: ' + token);
  }
  assert.ok(styles.includes('@keyframes solmintPaymentCardFloat'));
  assert.ok(styles.includes('@keyframes solmintSceneAura'));
  assert.ok(styles.includes('@media (prefers-reduced-motion: reduce)'));
  assert.ok(styles.includes('.solmint-3d-payment-card'));
  assert.ok(styles.includes('perspective: 1250px'));
  assert.ok(styles.includes('.solmint-market-track.is-moving'));
  assert.ok(styles.includes('@keyframes solmintMarketMarquee'));
  assert.ok(styles.includes('.solmint-3d-coin'));
  assert.ok(styles.includes('.solmint-footer__badges'));
});
