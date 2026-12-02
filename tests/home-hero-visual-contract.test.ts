import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const hero = readFileSync(resolve(process.cwd(), 'src/components/HomeExperience.tsx'), 'utf8');
const css = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf8');

test('homepage navigation no longer paints the oversized home header backdrop', () => {
  const match = css.match(/\.solmint-site-header--home\s*\{([^}]*)\}/s);
  assert.ok(match, 'Homepage header style must remain explicitly scoped.');
  assert.match(match[1], /background:\s*transparent\s*;/);
  assert.doesNotMatch(match[1], /radial-gradient|linear-gradient/);
});

test('homepage hero renders a Solmint Pay bank-card composition', () => {
  for (const token of [
    'solmint-3d-payment-card__brand',
    'solmint-3d-payment-card__chip',
    'solmint-3d-payment-card__contactless',
    'solmint-3d-payment-card__number',
    'solmint-3d-payment-card__network',
    'solmint-3d-payment-card__assets',
    'SOLANA NETWORK',
  ]) {
    assert.ok(hero.includes(token), 'Missing bank-card feature: ' + token);
  }
});

test('bank-card motion has a reduced-motion fallback and stays within the 3D scene', () => {
  assert.match(css, /@keyframes\s+solmintBankCardFloat/);
  assert.match(css, /@keyframes\s+solmintBankCardSheen/);
  assert.match(css, /animation-name:\s*solmintBankCardFloatMobile/);
  assert.match(css, /@keyframes\s+solmintBankCardFloatMobile/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.solmint-3d-payment-card\s*\{\s*animation:\s*none\s*!important;/);
  assert.match(css, /\.solmint-3d-payment-card\s*\{[^}]*aspect-ratio:\s*1\.586\s*\/\s*1/s);
});
