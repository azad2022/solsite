import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const indexHtml = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const heroSource = fs.readFileSync(new URL('../src/components/HeroSection.tsx', import.meta.url), 'utf8');
const headersFile = fs.readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');

test('homepage exposes exactly one crawlable H1 in initial HTML', () => {
  const rootMatch = indexHtml.match(/<div id="root">([\s\S]*?)<\/div>/i);
  assert.ok(rootMatch, 'root container is missing');
  const rootHtml = rootMatch[1];
  const h1Matches = rootHtml.match(/<h1\b/gi) ?? [];
  assert.equal(h1Matches.length, 1);
  assert.match(rootHtml, /<h1[^>]*>درگاه پرداخت ارز دیجیتال Solmint Pay<\/h1>/);
});

test('homepage initial SEO metadata is internally consistent', () => {
  const title = indexHtml.match(/<title>([^<]+)<\/title>/i)?.[1];
  const ogTitle = indexHtml.match(/<meta property="og:title" content="([^"]+)"\s*\/>/i)?.[1];
  const canonical = indexHtml.match(/<link rel="canonical" href="([^"]+)"\s*\/>/i)?.[1];

  assert.equal(title, 'درگاه پرداخت ارز دیجیتال سولمینت پی | Solmint Pay');
  assert.equal(ogTitle, title);
  assert.equal(canonical, 'https://solmint.ir/');
  assert.doesNotMatch(indexHtml, /solmint-hydrating/);
});

test('rendered Hero keeps a single matching H1', () => {
  const h1Matches = heroSource.match(/<h1\b/gi) ?? [];
  assert.equal(h1Matches.length, 1);
  assert.ok(heroSource.includes('درگاه پرداخت ارز دیجیتال'));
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
  const rootMatch = indexHtml.match(/<div id="root">([\\s\\S]*?)<\\/div>/i);
  assert.ok(rootMatch, 'root container is missing');
  const rootHtml = rootMatch[1];
  assert.match(rootHtml, /لینک پرداخت/);
  assert.match(rootHtml, /فاکتور/);
  assert.match(rootHtml, /مستندات API/);
  assert.match(rootHtml, /در نقشه راه توسعه قرار دارند/);
  assert.match(rootHtml, /href="\\/pay"/);
  assert.doesNotMatch(rootHtml, /href="\\/solana-meme-coin"|href="\\/solana-token"|href="\\/solana-nft"/);
});

test('homepage Hero describes the actual payment gateway instead of generic crypto creation', () => {
  assert.match(heroSource, /درگاه پرداخت ارز دیجیتال/);
  assert.match(heroSource, /ورود به پنل پذیرندگان/);
  assert.match(heroSource, /Solmint Pay/);
});
