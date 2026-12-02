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
  assert.equal(hero.split('<MarketTicker />').length - 1, 1);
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
  assert.doesNotMatch(ticker, /solmint-market-panel|MARKET OVERVIEW|نبض بازار رمزارزها|قیمت‌های به‌روز بازار/);
  assert.ok(ticker.includes('solmint-market-viewport'));
  assert.ok(ticker.includes("const FALLBACK_SYMBOLS = ['BTC', 'ETH', 'SOL'"));
  assert.ok(ticker.includes('priceUsd: null'));
  assert.ok(ticker.includes('function formatUsd(value: number | null)'));
});

test('home hero removes repeated payment copy and prioritizes the 3D card', () => {
  assert.equal(hero.split('<h1').length - 1, 1);
  assert.ok(hero.includes('<h1 id="solmint-home-title" className="sr-only">سولمینت</h1>'));
  assert.ok(hero.includes('Solmint Pay'));
  assert.ok(hero.includes('solmint-3d-payment-card__core'));
  const start = hero.indexOf('solmint-home-hero');
  const end = hero.indexOf('solmint-capabilities');
  assert.doesNotMatch(hero.slice(start, end), /درگاه پرداخت رمزارزی برای کسب‌وکار شما|برای مشتری ارسال کنید/);
  assert.doesNotMatch(hero, /نمای مفهومی|مبلغ نمونه|نه تراکنش واقعی/);
});

test('homepage motion is CSS-based, responsive and disabled for reduced-motion users', () => {
  for (const token of ['sm:px-6', 'lg:grid-cols', 'min-w-0', 'overflow-hidden']) {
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

test('homepage keeps a minimal payment visual with spherical assets and no duplicated hero strips', () => {
  assert.ok(hero.includes('solmint-3d-payment-card__core'));
  assert.ok(hero.includes('solmint-3d-coin--'));
  assert.doesNotMatch(hero, /solmint-home-eyebrow|solmint-home-asset|solmint-home-signal|solmint-3d-float|solmint-3d-scene__caption|solmint-3d-payment-asset/);
  assert.ok(styles.includes('.solmint-3d-coin::before'));
  assert.ok(styles.includes('border-radius: 50%;'));
  assert.ok(styles.includes('.solmint-site-header--home'));
  assert.doesNotMatch(styles, /\.solmint-3d-float/);
});

test('homepage native scrolling must not reserve a global gutter that shifts full-width Pay layouts', () => {
  const htmlStart = styles.indexOf('html {');
  const htmlEnd = styles.indexOf('}', htmlStart);
  const htmlBlock = styles.slice(htmlStart, htmlEnd);
  assert.doesNotMatch(htmlBlock, /overflow-y:\\s*(hidden|clip)/);
  assert.doesNotMatch(htmlBlock, /scrollbar-gutter/);
});

test('document scrolling stays native and does not use a fixed-height content-visibility placeholder', () => {
  assert.ok(styles.includes('overflow-x: clip;'));
  assert.match(styles, /\.solmint-home-experience\s*\{[^}]*overflow-y:\s*visible;/s);
  assert.match(styles, /body\s*\{[^}]*overflow-y:\s*visible;/s);
  assert.doesNotMatch(styles, /content-visibility:\s*auto/);
  assert.doesNotMatch(styles, /main\.flex-1\.relative\.z-10\s*>\s*\*/);
  assert.ok(styles.includes('.solmint-market-viewport'));
});

test('live market rail follows the 3D scene on mobile and spans the desktop hero grid', () => {
  assert.ok(hero.includes('<HeroVisual />'));
  assert.ok(hero.includes('<MarketTicker />'));
  assert.ok(hero.indexOf('<HeroVisual />') < hero.indexOf('<MarketTicker />'));
  assert.ok(styles.includes('.solmint-home-market-row'));
  assert.ok(styles.includes('background: transparent;'));
});
