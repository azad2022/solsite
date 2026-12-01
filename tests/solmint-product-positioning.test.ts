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
    assert.ok(routeBlock(path).includes('noindex: true'));
    assert.equal(sitemap.includes(`{ path: '${path}' }`), false);
  }
});

test('legacy Android application guide is excluded until its claims are reviewed', () => {
  assert.ok(routeBlock('/app-guide').includes('noindex: true'));
  assert.equal(sitemap.includes("{ path: '/app-guide' }"), false);
});

test('active read-only token analysis tools remain indexable and in the sitemap', () => {
  for (const path of ['/tools/solana-token-tools', '/tools/solana-token-scanner']) {
    assert.equal(routeBlock(path).includes('noindex: true'), false);
    assert.ok(sitemap.includes(path));
  }
});

test('homepage focuses on the payment product and mounts the market ticker only in the shared header', () => {
  assert.ok(app.includes("import { SolmintPayLandingPage as SolmintPayLanding, SolmintPayHomeSection as SolmintPayHome } from './components/SolmintPayLandingPage'"));
  assert.equal(app.includes('const SolmintPayHome = lazy'), false);
  assert.equal(app.includes('const SolmintPayLanding = lazy'), false);
  assert.ok(app.includes('<HeroSection onExploreFeatures={scrollToFeatures} />'));
  assert.ok(app.includes('<SolmintPayHome'));
  assert.ok(app.includes('<AppFeaturesSection />'));
  assert.ok(header.includes("import { HeaderMarketTicker } from './HeaderMarketTicker';"));
  assert.equal((header.match(/<HeaderMarketTicker\\s*\\/>/g) || []).length, 1);
  assert.equal(app.includes('<MemeTicker />'), false);
  assert.equal(app.includes('<RoadmapSection />'), false);
});

test('unreleased token and NFT tools are described as roadmap items, not active product features', () => {
  assert.match(roadmap, /در نقشه راه/);
  assert.match(roadmap, /هنوز منتشر نشده است/);
  assert.match(faq, /نقشه راه توسعه اکوسیستم سولمینت هستند/);
  assert.doesNotMatch(header, /ساخت توکن|ساخت میم کوین|ساخت NFT/);
});
