import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

const read = (path: string) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const seo = read('src/utils/seoManager.ts');
const sitemap = read('functions/sitemap-pages.xml.ts');
const app = read('src/App.tsx');
const roadmap = read('src/components/AppFeaturesSection.tsx');
const faq = read('src/components/FaqSection.tsx');
const header = read('src/components/Header.tsx');

function routeBlock(path: string): string {
  const marker = "'" + path + "': {";
  const start = seo.indexOf(marker);
  assert.ok(start >= 0, 'Missing SEO route: ' + path);
  const end = seo.indexOf('\n  },', start);
  assert.ok(end > start, 'Could not isolate SEO route: ' + path);
  return seo.slice(start, end);
}

test('token, meme coin and NFT creation URLs are explicitly unpublished and noindex', () => {
  for (const path of ['/solana-token', '/solana-meme-coin', '/solana-nft']) {
    assert.match(routeBlock(path), /noindex:\\s*true/);
    assert.doesNotMatch(sitemap, new RegExp(path.replaceAll('/', '\\\\/')));
  }
});

test('legacy Android application guide is excluded until its claims are reviewed', () => {
  assert.match(routeBlock('/app-guide'), /noindex:\\s*true/);
  assert.doesNotMatch(sitemap, /app-guide/);
});

test('active read-only token analysis tools remain indexable and in the sitemap', () => {
  for (const path of ['/tools/solana-token-tools', '/tools/solana-token-scanner']) {
    assert.doesNotMatch(routeBlock(path), /noindex:\\s*true/);
    assert.ok(sitemap.includes(path));
  }
});

test('homepage focuses on the payment product and does not render the ticker or duplicate roadmap', () => {
  assert.ok(app.includes('<HeroSection onExploreFeatures={scrollToFeatures} />'));
  assert.ok(app.includes('<SolmintPayHome'));
  assert.ok(app.includes('<AppFeaturesSection />'));
  assert.doesNotMatch(app, /<MemeTicker\\s*\\/>/);
  assert.doesNotMatch(app, /<RoadmapSection\\s*\\/>/);
});

test('unreleased token and NFT tools are described as roadmap items, not active product features', () => {
  assert.match(roadmap, /در نقشه راه/);
  assert.match(roadmap, /هنوز منتشر نشده است/);
  assert.match(faq, /هنوز به‌عنوان ابزار قابل استفاده منتشر نشده است/);
  assert.doesNotMatch(header, /ساخت توکن|ساخت میم کوین|ساخت NFT/);
});
