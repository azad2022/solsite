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

test('rendered Hero keeps a single matching H1', () => {
  const h1Matches = heroSource.match(/<h1\b/gi) ?? [];
  assert.equal(h1Matches.length, 1);
  assert.ok(heroSource.includes('درگاه پرداخت رمزارزی'));
  assert.doesNotMatch(heroSource, /درگاه دریافت رمزارز|پرداخت روی سولانا/);
  assert.ok(heroSource.includes('برای کسب‌وکار شما'));
  assert.ok(heroSource.includes('Solmint Pay'));
});

test('homepage SPA shell must revalidate so deployment asset fingerprints cannot go stale', () => {
  const match = headersFile.match(/\/\n\s+Cache-Control:\s*([^\n]+)/);
  assert.ok(match, 'homepage Cache-Control rule is missing');
  assert.match(match[1], /max-age=0/);
  assert.match(match[1], /must-revalidate/);
  assert.doesNotMatch(match[1], /s-maxage|stale-while-revalidate/);
});

test('homepage static HTML explains the active payment product and keeps roadmap tools secondary', () => {
  const rootStart = indexHtml.indexOf('<div id="root">');
  const rootEnd = indexHtml.indexOf('<script type="module"');
  const rootHtml = indexHtml.slice(rootStart, rootEnd);
  assert.ok(rootHtml.includes('لینک پرداخت'));
  assert.ok(rootHtml.includes('فاکتور'));
  assert.ok(rootHtml.includes('مستندات API'));
  assert.ok(rootHtml.includes('در نقشه راه توسعه قرار دارند'));
  assert.ok(rootHtml.includes('href="/pay"'));
  assert.equal(rootHtml.includes('href="/solana-meme-coin"'), false);
  assert.equal(rootHtml.includes('href="/solana-token"'), false);
  assert.equal(rootHtml.includes('href="/solana-nft"'), false);
});

test('homepage Hero describes the actual payment gateway instead of generic crypto creation', () => {
  assert.ok(heroSource.includes('درگاه پرداخت رمزارزی'));
  assert.ok(heroSource.includes('برای کسب‌وکار شما'));
  assert.ok(heroSource.includes('ورود به پنل پذیرندگان'));
  assert.ok(heroSource.includes('Solmint Pay'));
});
