import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

const read = (path: string) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const header = read('src/components/Header.tsx');
const app = read('src/App.tsx');
const ticker = read('src/components/HeaderMarketTicker.tsx');
const tickerService = read('src/utils/memeTickerService.ts');
const hero = read('src/components/HomeExperience.tsx');
const styles = read('src/index.css');

test('live market ticker is mounted once in the shared responsive header', () => {
  assert.ok(header.includes("import { HeaderMarketTicker } from './HeaderMarketTicker';"));
  assert.equal((header.match(/<HeaderMarketTicker\s*\/>/g) || []).length, 1);
  assert.equal(app.includes('<HeaderMarketTicker />'), false, 'The ticker must not be duplicated at page level.');
  assert.equal(app.includes('<MemeTicker />'), false, 'Legacy no-op ticker must not be mounted.');
});

test('market ticker uses the existing public Supabase feed and does not invent prices', () => {
  assert.ok(ticker.includes('fetchMemeTickerFeed()'));
  assert.ok(tickerService.includes("const FUNCTION_NAME = 'meme-price-ticker';"));
  assert.ok(ticker.includes("if (value == null || !Number.isFinite(value)) return '—';"));
  assert.ok(ticker.includes('solmint_market_ticker_feed_v1'));
  assert.ok(ticker.includes('aria-label="قیمت لحظه‌ای ارزهای دیجیتال"'));
  assert.ok(ticker.includes('aria-hidden="true"'));
});

test('home hero keeps one brand-level heading and labels its payment mock as illustrative', () => {
  assert.equal((hero.match(/<h1\b/g) || []).length, 1);
  assert.ok(hero.includes('سولمینت؛ مسیر روشن'));
  assert.ok(hero.includes('Solmint Pay'));
  assert.ok(hero.includes('نمای مفهومی'));
  assert.ok(hero.includes('نه تراکنش واقعی'));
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
  assert.ok(styles.includes('.solmint-header-market-rail > [aria-hidden="true"]'));
});
