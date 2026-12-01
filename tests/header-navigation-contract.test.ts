import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const header = readFileSync(resolve(process.cwd(), 'src/components/Header.tsx'), 'utf8');

test('primary navigation makes Home, payment product and developer entry points explicit', () => {
  for (const label of ['خانه', 'درگاه پرداخت', 'مستندات API', 'کیف پول سولانا', 'وبلاگ']) {
    assert.ok(header.includes(label), 'Missing primary destination: ' + label);
  }
  assert.equal((header.match(/data-header-primary-nav/g) || []).length, 1);
  assert.equal((header.match(/data-nav-key="home"/g) || []).length, 2, 'Home destination must exist on desktop and mobile.');
  assert.equal((header.match(/data-nav-key="pay"/g) || []).length, 2, 'Pay marketing link must exist on desktop and mobile.');
  assert.equal((header.match(/data-nav-key="merchant-login"/g) || []).length, 2, 'Merchant login must exist on desktop and mobile.');
  assert.ok(header.includes('href="/pay"'), 'Merchant dashboard must be a direct link to /pay.');
  assert.ok(header.includes('href="/api-docs/"'), 'API docs must be directly reachable.');
});

test('future creation tools stay out of primary navigation and the live market ticker is mounted once', () => {
  assert.doesNotMatch(header, /ساخت توکن|ساخت میم کوین|ساخت NFT/);
  assert.ok(header.includes("import { HeaderMarketTicker } from './HeaderMarketTicker';"));
  assert.equal((header.match(/<HeaderMarketTicker\s*\/>/g) || []).length, 1, 'Market ticker must be mounted exactly once in the shared header.');
});

test('secondary Solana destinations remain available without competing with Pay', () => {
  assert.ok(header.includes('href="/solana-wallet"'));
  assert.ok(header.includes('href="/solana-price"'));
  assert.ok(header.includes('href="/blog"'));
});

test('administrative CMS access remains separate from the merchant dashboard', () => {
  assert.ok(header.includes('ورود مدیریت سایت'));
  assert.ok(header.includes('openAdminModal'));
});
