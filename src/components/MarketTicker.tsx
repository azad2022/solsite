import React, { useEffect, useMemo, useState } from 'react';
import { Activity, ArrowUpLeft } from 'lucide-react';
import { fetchMemeTickerFeed, type MemeTickerFeed, type MemeTickerItem } from '../utils/memeTickerService';

const CACHE_KEY = 'solmint_market_ticker_feed_v1';
const FALLBACK_SYMBOLS = ['BTC', 'ETH', 'SOL', 'BNB', 'XRP', 'DOGE', 'ADA', 'AVAX', 'LINK', 'DOT', 'LTC', 'USDC', 'USDT'];
const FALLBACK_FEED: MemeTickerFeed = {
  enabled: true,
  provider: 'pending-live-market-data',
  refreshSeconds: 30,
  speedSeconds: 90,
  items: FALLBACK_SYMBOLS.map((symbol, order) => ({
    id: 'fallback-' + symbol,
    source: 'binance',
    pair: symbol + 'USDT',
    mint: '',
    symbol,
    name: symbol,
    logoUrl: LOCAL_LOGOS[symbol] || '',
    enabled: true,
    order,
    priceUsd: null,
    change24h: null,
  })),
};

const LOCAL_LOGOS: Record<string, string> = {
  SOL: '/assets/crypto/sol.svg',
  BTC: '/assets/crypto/btc.svg',
  ETH: '/assets/crypto/eth.svg',
  BNB: '/assets/crypto/bnb.svg',
  XRP: '/assets/crypto/xrp.svg',
  DOGE: '/assets/crypto/doge.svg',
  ADA: '/assets/crypto/ada.svg',
  AVAX: '/assets/crypto/avax.svg',
  LINK: '/assets/crypto/link.svg',
  DOT: '/assets/crypto/polkadot.svg',
  LTC: '/assets/crypto/litecoin.svg',
  USDC: '/assets/crypto/usdc.svg',
  USDT: '/assets/crypto/usdt.svg',
};

function normalizeFeed(feed: MemeTickerFeed): MemeTickerFeed {
  if (feed.enabled === false || !Array.isArray(feed.items)) return { ...feed, enabled: false, items: [] };

  const unique = new Map<string, MemeTickerItem>();
  for (const raw of feed.items) {
    const symbol = String(raw.symbol || '').trim().toUpperCase();
    if (!raw.enabled || !LOCAL_LOGOS[symbol]) continue;
    unique.set(symbol, { ...raw, symbol, logoUrl: LOCAL_LOGOS[symbol] });
  }

  const liveItems = [...unique.values()].sort((a, b) => a.order - b.order);
  return {
    ...feed,
    enabled: true,
    items: liveItems.length ? liveItems : FALLBACK_FEED.items,
  };
}

function readCache(): MemeTickerFeed | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as MemeTickerFeed;
    if (!parsed || !Array.isArray(parsed.items)) return null;
    const normalized = normalizeFeed(parsed);
    return normalized.items.length ? normalized : null;
  } catch {
    return null;
  }
}

function writeCache(feed: MemeTickerFeed) {
  if (!feed.items.length) return;
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify({
      ...feed,
      fetchedAt: feed.fetchedAt || new Date().toISOString(),
    }));
  } catch {
    // Storage is optional; the live feed remains usable without it.
  }
}

function formatUsd(value: number | null) {
  if (!Number.isFinite(value) || value <= 0) return '—';
  if (value >= 1000) return '$' + value.toLocaleString('en-US', { maximumFractionDigits: 0 });
  if (value >= 1) return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (value >= 0.01) return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 4, maximumFractionDigits: 6 });
  return '$' + value.toLocaleString('en-US', { minimumFractionDigits: 6, maximumFractionDigits: 10 });
}

const MarketItem: React.FC<{ item: MemeTickerItem }> = ({ item }) => {
  const symbol = item.symbol.toUpperCase();
  const logo = LOCAL_LOGOS[symbol];
  if (!logo) return null;

  const change = item.change24h;
  const hasChange = typeof change === 'number' && Number.isFinite(change);
  const changeClass = !hasChange ? 'is-neutral' : change >= 0 ? 'is-positive' : 'is-negative';
  const content = (
    <>
      <img src={logo} alt="" aria-hidden="true" width={30} height={30} loading="lazy" decoding="async" className="solmint-market-item__logo" />
      <span className="solmint-market-item__identity">
        <b>{symbol}</b>
        <small>{item.name && item.name !== symbol ? item.name : 'رمزارز'}</small>
      </span>
      <span className="solmint-market-item__values" dir="ltr">
        <b>{formatUsd(item.priceUsd)}</b>
        <small className={changeClass}>
          {hasChange ? (change >= 0 ? '+' : '') + change.toFixed(2) + '%' : '—'}
        </small>
      </span>
    </>
  );

  if (symbol === 'SOL') {
    return (
      <a href="/solana-price" aria-label={'قیمت لحظه‌ای سولانا ' + formatUsd(item.priceUsd)} className="solmint-market-item" dir="ltr">
        {content}
        <ArrowUpLeft className="solmint-market-item__link" aria-hidden="true" />
      </a>
    );
  }
  return <div className="solmint-market-item" dir="ltr">{content}</div>;
};

export const MarketTicker: React.FC = () => {
  const [feed, setFeed] = useState<MemeTickerFeed>(() => (
    typeof window === 'undefined' ? FALLBACK_FEED : readCache() || FALLBACK_FEED
  ));

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const fresh = normalizeFeed(await fetchMemeTickerFeed());
        if (cancelled) return;
        setFeed(fresh);
        writeCache(fresh);
      } catch {
        // Keep only previously received market values; never substitute placeholder prices.
      }
    };
    void load();
    const timer = window.setInterval(load, Math.max(30000, (feed.refreshSeconds || 30) * 1000));
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [feed.refreshSeconds]);

  const items = useMemo(
    () => feed.items.filter(item => Boolean(LOCAL_LOGOS[item.symbol.toUpperCase()])),
    [feed.items],
  );

  if (!feed.enabled || !items.length) return null;
  const duration = Math.max(70, feed.speedSeconds || 90);
  const hasLivePrice = items.some(item => typeof item.priceUsd === 'number' && Number.isFinite(item.priceUsd) && item.priceUsd > 0);

  return (
    <section className="solmint-market-wrap relative z-20 mx-auto" aria-label="قیمت لحظه‌ای رمزارزها" dir="rtl">
      <div className="solmint-market-panel">
        <div className="solmint-market-panel__heading">
          <div className="flex items-center gap-3">
            <span className="solmint-market-live" aria-hidden="true"><Activity className="h-4 w-4" /></span>
            <div>
              <p className="solmint-market-panel__eyebrow">MARKET OVERVIEW</p>
              <h2>نبض بازار رمزارزها</h2>
            </div>
          </div>
          <span className="solmint-market-panel__status"><i aria-hidden="true" />{hasLivePrice ? 'قیمت‌های به‌روز بازار' : 'در انتظار دادهٔ قیمت'}</span>
        </div>

        <div className="solmint-market-viewport" dir="ltr">
          <div
            className={'solmint-market-track ' + (items.length > 2 ? 'is-moving' : '')}
            style={{ animationDuration: duration + 's' }}
          >
            <div className="solmint-market-set">
              {items.map(item => <MarketItem key={item.id} item={item} />)}
            </div>
            {items.length > 2 && (
              <div className="solmint-market-set" aria-hidden="true">
                {items.map(item => <MarketItem key={'copy-' + item.id} item={item} />)}
              </div>
            )}
          </div>
          <span className="solmint-market-fade solmint-market-fade--start" aria-hidden="true" />
          <span className="solmint-market-fade solmint-market-fade--end" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
