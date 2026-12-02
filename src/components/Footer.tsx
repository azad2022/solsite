import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUpLeft, ArrowUpRight, Code2, Layers3, Lock, ShieldCheck, Wallet } from 'lucide-react';
import type { Article } from '../types';
import { TrustBadges } from './TrustBadges';

interface FooterProps {
  onNavigate?: (path: string) => void;
  openAdminModal: () => void;
  currentPath?: string;
  articles?: Article[];
}

const TOOL_KEYWORDS: Record<string, string[]> = {
  '/tools/solana-token-tools': ['سولانا', 'توکن', 'token-2022', 'spl token', 'mint', 'authority', 'امنیت'],
  '/tools/solana-token-scanner': ['سولانا', 'توکن', 'token-2022', 'mint', 'mint authority', 'freeze authority', 'tokenomics', 'امنیت'],
  '/tools/token-2022-inspector': ['token-2022', 'سولانا', 'توکن', 'spl token', 'extension', 'transfer fee', 'transfer hook'],
};
function normalize(value: unknown) {
  return String(value ?? '').toLocaleLowerCase('fa-IR').replace(/\u200c/g, ' ').replace(/\s+/g, ' ').trim();
}
function toTags(value: unknown): string[] {
  if (Array.isArray(value)) return value.map(item => String(item)).filter(Boolean);
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed.map(item => String(item)).filter(Boolean);
    } catch {}
    return value.split(',').map(item => item.trim()).filter(Boolean);
  }
  return [];
}
function scoreArticle(article: Article, keywords: string[]) {
  const text = normalize([article.title, article.summary, toTags(article.tags).join(' '), article.category].join(' '));
  return keywords.reduce((total, keyword) => total + (text.includes(normalize(keyword)) ? (keyword.length > 8 ? 4 : 2) : 0), 0);
}

const ToolRelatedArticles: React.FC<{ articles: Article[]; pathname: string }> = ({ articles, pathname }) => {
  const related = useMemo(() => {
    const published = articles.filter(article => !article.isDraft && Boolean(article.slug) && Boolean(article.title));
    const keywords = TOOL_KEYWORDS[pathname] || [];
    const ranked = published.map(article => ({ article, score: scoreArticle(article, keywords) }))
      .sort((a, b) => b.score - a.score || String(b.article.publishedAt || '').localeCompare(String(a.article.publishedAt || '')));
    const matched = ranked.filter(item => item.score > 0).slice(0, 5).map(item => item.article);
    if (matched.length >= 5) return matched;
    const used = new Set(matched.map(article => article.id || article.slug));
    const fallback = ranked.filter(item => !used.has(item.article.id || item.article.slug)).slice(0, 5 - matched.length).map(item => item.article);
    return [...matched, ...fallback];
  }, [articles, pathname]);

  if (!related.length) return null;
  return (
    <section className="w-full" dir="rtl" aria-labelledby="footer-related-articles-title">
      <div className="rounded-3xl border border-slate-800/80 bg-slate-950/70 p-5 sm:p-7">
        <h2 id="footer-related-articles-title" className="text-xl font-black text-white sm:text-2xl">مقالات مرتبط</h2>
        <nav className="mt-4" aria-label="مقالات مرتبط">
          <ul className="divide-y divide-slate-800/80">
            {related.map(article => (
              <li key={article.id || article.slug}>
                <a href={'/article/' + encodeURIComponent(String(article.slug))} className="block py-3 text-sm font-bold leading-7 text-slate-200 transition hover:text-[#14F195] sm:text-base">{article.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
};

interface FooterLinkProps {
  href: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}
const FooterLink: React.FC<FooterLinkProps> = ({ href, children, onClick }) => (
  <a href={href} onClick={onClick} className="group inline-flex min-h-8 items-center gap-2 text-[12px] leading-6 text-slate-400 transition-colors hover:text-[#75efba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195]">
    <span className="h-1 w-1 rounded-full bg-slate-700 transition-colors group-hover:bg-[#14F195]" aria-hidden="true" />
    {children}
  </a>
);

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  openAdminModal,
  currentPath: currentPathProp,
  articles: articlesProp,
}) => {
  const normalizedPath = (currentPathProp || window.location.pathname).replace(/\/+$/, '') || '/';
  const [fetchedArticles, setFetchedArticles] = useState<Article[]>([]);

  useEffect(() => {
    if (!TOOL_KEYWORDS[normalizedPath] || articlesProp) return;
    const controller = new AbortController();
    fetch('/api/articles', {
      credentials: 'same-origin',
      cache: 'no-store',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })
      .then(response => response.ok ? response.json() : null)
      .then(payload => {
        if (!controller.signal.aborted && Array.isArray(payload?.articles)) setFetchedArticles(payload.articles);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [normalizedPath, articlesProp]);

  const articles = articlesProp || fetchedArticles;
  const handleNav = (path: string) => {
    if (onNavigate) onNavigate(path);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const handleSpaLink = (path: string): React.MouseEventHandler<HTMLAnchorElement> => event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    handleNav(path);
  };
  const handleRoadmapLink: React.MouseEventHandler<HTMLAnchorElement> = event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    handleNav('/');
    window.setTimeout(() => document.getElementById('app-features')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
  };

  return (
    <footer className="solmint-footer relative overflow-hidden border-t border-white/[0.08] bg-[#050910] pb-7 pt-14 text-slate-300 sm:pt-16" dir="rtl">
      <div className="pointer-events-none absolute -left-36 top-0 h-80 w-80 rounded-full bg-[#9945FF]/[0.07] blur-[100px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-36 bottom-0 h-80 w-80 rounded-full bg-[#14F195]/[0.055] blur-[100px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        {TOOL_KEYWORDS[normalizedPath] && <ToolRelatedArticles articles={articles} pathname={normalizedPath} />}

        <div className="solmint-footer__main grid gap-10 border-b border-white/[0.08] pb-10 lg:grid-cols-[1.1fr_2fr] lg:gap-16">
          <div className="solmint-footer__brand max-w-sm">
            <a href="/" onClick={handleSpaLink('/')} className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195]" aria-label="صفحه اصلی سولمینت">
              <img src="/assets/solmint-mascot-solana-coin.webp?v=2" alt="" width="56" height="56" loading="lazy" decoding="async" className="h-12 w-12 object-contain" />
              <span>
                <span className="block text-lg font-black tracking-tight text-white">سولمینت</span>
                <span className="mt-0.5 block font-mono text-[9px] font-bold uppercase tracking-[.22em] text-[#14F195]" dir="ltr">SOLMINT ECOSYSTEM</span>
              </span>
            </a>
            <p className="solmint-footer__brand-copy mt-5 text-xs leading-8 text-slate-400">
              سولمینت، اکوسیستمی از ابزارهای سولانا با تمرکز بر Solmint Pay است؛ راهکار دریافت رمزارز برای کسب‌وکارها از طریق لینک پرداخت، فاکتور و اتصال نرم‌افزاری.
            </p>
            <div className="mt-5 grid max-w-[330px] grid-cols-3 gap-2" aria-label="دارایی‌های پرداخت روی سولانا">
              {[
                { symbol: 'SOL', logo: '/assets/crypto/solana-color-v3.svg' },
                { symbol: 'USDC', logo: '/assets/crypto/usdc.svg' },
                { symbol: 'USDT', logo: '/assets/crypto/usdt.svg' },
              ].map(asset => (
                <span key={asset.symbol} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-white/[0.09] bg-white/[0.035] px-2 py-2 font-mono text-[10px] font-extrabold text-slate-200" dir="ltr">
                  <img src={asset.logo} alt="" width="18" height="18" loading="lazy" decoding="async" />
                  {asset.symbol}
                </span>
              ))}
            </div>
            <a href="/solmint-pay" onClick={handleSpaLink('/solmint-pay')} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#14F195]/25 bg-[#14F195]/[0.075] px-4 py-2.5 text-[11px] font-extrabold text-[#9af7ce] shadow-[0_12px_30px_-22px_rgba(20,241,149,.9)] transition hover:border-[#14F195]/45 hover:bg-[#14F195]/[0.14]">
              آشنایی با Solmint Pay <ArrowUpLeft className="h-3.5 w-3.5" />
            </a>
          </div>

          <nav aria-label="پیوندهای فوتر" className="solmint-footer__nav grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            <div className="space-y-3">
              <h2 className="flex items-center gap-2 text-[12px] font-black text-white"><Wallet className="h-4 w-4 text-[#14F195]" />محصولات</h2>
              <ul className="space-y-1.5">
                <li><FooterLink href="/solmint-pay" onClick={handleSpaLink('/solmint-pay')}>درگاه Solmint Pay</FooterLink></li>
                <li><FooterLink href="/pay">پنل پذیرندگان</FooterLink></li>
                <li><FooterLink href="/solana-wallet" onClick={handleSpaLink('/solana-wallet')}>کیف پول سولانا</FooterLink></li>
                <li><FooterLink href="/solana-price" onClick={handleSpaLink('/solana-price')}>قیمت سولانا</FooterLink></li>
              </ul>
            </div>
            <div className="space-y-3">
              <h2 className="flex items-center gap-2 text-[12px] font-black text-white"><Layers3 className="h-4 w-4 text-[#14F195]" />ابزارها</h2>
              <ul className="space-y-1.5">
                <li><FooterLink href="/tools/solana-token-tools" onClick={handleSpaLink('/tools/solana-token-tools')}>ابزارهای بررسی توکن</FooterLink></li>
                <li><FooterLink href="/security" onClick={handleSpaLink('/security')}>امنیت و شفافیت</FooterLink></li>
                <li><FooterLink href="/#app-features" onClick={handleRoadmapLink}>نقشه راه اکوسیستم</FooterLink></li>
                <li><FooterLink href="/" onClick={handleSpaLink('/')}>صفحه اصلی</FooterLink></li>
              </ul>
            </div>
            <div className="space-y-3">
              <h2 className="flex items-center gap-2 text-[12px] font-black text-white"><Code2 className="h-4 w-4 text-[#14F195]" />منابع</h2>
              <ul className="space-y-1.5">
                <li><FooterLink href="/api-docs/">مستندات API</FooterLink></li>
                <li><FooterLink href="/faq" onClick={handleSpaLink('/faq')}>سؤالات متداول</FooterLink></li>
                <li><FooterLink href="/blog" onClick={handleSpaLink('/blog')}>وبلاگ و آموزش‌ها</FooterLink></li>
                <li><FooterLink href="https://github.com/azad2022/solsite">مخزن GitHub</FooterLink></li>
              </ul>
            </div>
            <div className="space-y-3">
              <h2 className="flex items-center gap-2 text-[12px] font-black text-white"><ShieldCheck className="h-4 w-4 text-[#14F195]" />حساب کاربری</h2>
              <ul className="space-y-1.5">
                <li><FooterLink href="/pay">ورود به پنل پذیرندگان</FooterLink></li>
                <li><button type="button" onClick={openAdminModal} className="inline-flex min-h-8 items-center gap-2 text-[12px] leading-6 text-slate-400 transition hover:text-[#75efba] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195]"><span className="h-1 w-1 rounded-full bg-slate-700" aria-hidden="true" /><Lock className="h-3.5 w-3.5" />ورود / ثبت‌نام</button></li>
              </ul>
            </div>
          </nav>
        </div>

        <section className="solmint-footer__badges grid items-center gap-5 rounded-3xl border border-white/[0.075] bg-white/[0.018] p-4 sm:p-5 lg:grid-cols-[.7fr_1.3fr]" aria-label="نشان‌ها و منابع بیرونی">
          <div>
            <p className="text-xs font-black text-white">حضور و منابع عمومی سولمینت</p>
            <p className="mt-2 text-[11px] leading-6 text-slate-500">صفحه‌های عمومی و سرویس‌های بیرونی مرتبط با برند سولمینت.</p>
          </div>
          <div className="min-w-0"><TrustBadges /></div>
        </section>

        <div className="solmint-footer__end flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-center text-[10px] leading-6 text-slate-500 sm:text-right">تمامی حقوق برای برند و پلتفرم سولمینت (solmint.ir) محفوظ است.</p>
          <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 sm:justify-end" dir="ltr">
            <span className="font-mono font-extrabold tracking-wide text-white">SOLMINT PAY</span>
            <span className="h-1 w-1 rounded-full bg-[#14F195]" />
            <span>Crypto Payment Gateway</span>
            <ArrowUpRight className="h-3 w-3 text-[#14F195]" aria-hidden="true" />
          </div>
        </div>
      </div>
    </footer>
  );
};
