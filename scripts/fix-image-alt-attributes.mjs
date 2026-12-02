import fs from 'node:fs';
import path from 'node:path';

const repoRoot = process.cwd();
const headerPath = path.join(repoRoot, 'src/components/Header.tsx');
const tickerPath = path.join(repoRoot, 'src/components/MarketTicker.tsx');

function updateHeader(filePath) {
  const original = fs.readFileSync(filePath, 'utf8');
  const next = original.replace(
    /<img src="\/assets\/solmint-mascot-solana-coin\.webp\?v=2" alt="" aria-hidden="true"/,
    '<img src="/assets/solmint-mascot-solana-coin.webp?v=2" alt="لوگوی سولمینت"'
  );

  if (next !== original) fs.writeFileSync(filePath, next, 'utf8');
  return next;
}

const header = updateHeader(headerPath);
const ticker = fs.readFileSync(tickerPath, 'utf8');

if (!header.includes('alt="لوگوی سولمینت"')) {
  throw new Error('Header mascot alt attribute was not applied.');
}
if (header.includes('solmint-mascot-solana-coin.webp?v=2" alt=""')) {
  throw new Error('Header mascot still has an empty alt attribute.');
}

// Coin marks are decorative because each ticker card exposes the same currency
// through its adjacent text symbol. Keep the SVG hidden from assistive technology
// rather than announcing a redundant "logo" after the currency name.
if (!ticker.includes('<img src={logo} alt="" aria-hidden="true"')) {
  throw new Error('Market ticker coin icons must remain decorative beside their text symbols.');
}
if (!ticker.includes('className="solmint-market-item__logo"')) {
  throw new Error('Market ticker coin icon styling was not found.');
}

console.log('✓ Image alt hardening verified (brand logo named; ticker icons correctly decorative).');
