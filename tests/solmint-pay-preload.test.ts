import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const entrypoint = fs.readFileSync(new URL('../src/main.tsx', import.meta.url), 'utf8');

test('Solmint Pay landing route is preloaded before the React application mounts', () => {
  assert.match(
    entrypoint,
    /if \(path === '\/solmint-pay'\) \{ void import\('\.\/components\/SolmintPayLandingPage'\); return; \}/
  );
});
