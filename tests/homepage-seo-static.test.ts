import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const indexHtml = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const heroSource = fs.readFileSync(new URL('../src/components/HomeExperience.tsx', import.meta.url), 'utf8');
const headersFile = fs.readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');

test('homepage exposes exactly one crawlable H1 in initial HTML', () => {
  const rootStart = indexHtml.indexOf('<div id="root">');
  const rootEnd = indexHtml.indexOf('<script type="module"');
  assert.ok(rootStart >= 0 && rootEnd > rootStart, 'root container is missing');
  const rootHtml = indexHtml.slice(rootStart, rootEnd);
  const h1Matches = rootHtml.match(/<h1\b/gi) ?? [];
  assert.equal(h1Matches.length, 1);
  assert.match(rootHtml, /<h1[^>]*>درگاه پرداخت رمزارزی برای کسب‌وکار شما<\/h1>/);
});

test('homepage initial SEO metadata is internally consistent', () => {
  const title = indexHtml.match(/<title>([^<]+)<\/title>/i)?.[1];
  const ogTitle = indexHtml.match(/<meta property="og:title" content="([^"]+)"\s*\/>/i)?.[1];
  const canonical = indexHtml.match(/<link rel="canonical" href="([^"]+)"\s*\/>/i)?.[1];

  assert.equal(title, 'سولمینت | درگاه پرداخت رمزارزی Solmint Pay و اکوسیستم سولانا');
  assert.equal(ogTitle, title);
  assert.equal(canonical, 'https://solmint.ir/');
  assert.doesNotMatch(indexHtml, /solmint-hydrating/);
});

test('rendered homepage keeps one concise semantic heading without repeating the payment proposition', () => {
  const h1Matches = heroSource.match(/<h1\b/gi) ?? [];
  assert.equal(h1Matches.length, 1);
  assert.ok(heroSource.includes('<h1 id="solmint-home-title" className="sr-only">سولمینت</h1>'));
  assert.doesNotMatch(heroSource.slice(heroSource.indexOf('solmint-home-hero'), heroSource.indexOf('solmint-capabilities')), /درگاه پرداخت رمزارزی|برای کسب‌وکار شما|برای مشتری ارسال کنید/);
  assert.ok(heroSource.includes('Solmint Pay'));
  assert.ok(heroSource.includes('<MarketTicker />'));
});

test('homepage SPA shell must revalidate so deployment asset fingerprints cannot go stale', () => {
  const match = headersFile.match(/\/\n\s+Cache-Control:\s*([^\n]+)/);
  assert.ok(match, 'homepage Cache-Control rule is missing');
  assert.match(match[1], /max-age=0/);
  assert.match(match[1], /must-revalidate/);
  assert.doesNotMatch(match[1], /s-maxage|stale-while-revalidate/);
});

test('homepage static fallback is compact and leaves detailed product content to the loaded page', () => {
  const rootStart = indexHtml.indexOf('<div id="root">');
  const rootEnd = indexHtml.indexOf('<script type="module"');
  const rootHtml = indexHtml.slice(rootStart, rootEnd);
  assert.ok(rootHtml.includes('Solmint Pay'));
  assert.ok(rootHtml.includes('href="/pay"'));
  assert.doesNotMatch(rootHtml, /ابزارهای اصلی برای ساخت و پیگیری پرداخت|پرداخت روی شبکه سولانا|اکوسیستم سولمینت در کنار محصول اصلی|دارایی‌های پیکربندی‌شده فعلی/);
  assert.equal(rootHtml.includes('href="/solana-meme-coin"'), false);
  assert.equal(rootHtml.includes('href="/solana-token"'), false);
  assert.equal(rootHtml.includes('href="/solana-nft"'), false);
});

test('homepage hero is led by the 3D payment card and places the ticker immediately after it', () => {
  const heroStart = heroSource.indexOf('solmint-home-hero');
  const capabilityStart = heroSource.indexOf('solmint-capabilities');
  const firstScene = heroSource.indexOf('<HeroVisual />', heroStart);
  const firstTicker = heroSource.indexOf('<MarketTicker />', heroStart);
  assert.ok(heroSource.includes('className="sr-only">سولمینت</h1>'));
  assert.ok(heroStart >= 0 && capabilityStart > heroStart);
  assert.ok(firstScene > heroStart && firstTicker > firstScene && firstTicker < capabilityStart);
  assert.doesNotMatch(heroSource.slice(heroStart, capabilityStart), /درگاه پرداخت رمزارزی برای کسب‌وکار شما|قیمت‌های به‌روز بازار|MARKET OVERVIEW|نبض بازار رمزارزها/);
});
