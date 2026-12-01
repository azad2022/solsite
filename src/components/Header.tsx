import React, { useState } from 'react';
import { authClient } from '../utils/authClient';
import { HeaderMarketTicker } from './HeaderMarketTicker';
import { SolanaStatus, UserAccount } from '../types';
import { Menu, X, BookOpen, User, LogOut, ShieldCheck, Smartphone, ArrowUpRight, Wallet } from 'lucide-react';

export const SolanaLogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
    <path d="M5 5.2A2 2 0 0 1 6.74 4h11.79a1.5 1.5 0 0 1 1.06 2.56l-2.2 2.2a1.5 1.5 0 0 1-1.06.44H4.54a1.5 1.5 0 0 1-1.06-2.56L5 5.2Z" fill="currentColor" />
    <path d="M5.67 9.8h13.79a1.5 1.5 0 0 1 1.06 2.56L19 13.88a1.5 1.5 0 0 1-1.06.44H4.25a1.5 1.5 0 0 1-1.06-2.56l1.42-1.52a1.5 1.5 0 0 1 1.06-.44Z" fill="currentColor" opacity=".8" />
    <path d="M5 15.76h13.25a1.5 1.5 0 0 1 1.06 2.56l-1.52 1.44A2 2 0 0 1 16.41 20H4.62a1.5 1.5 0 0 1-1.06-2.56l.38-.38A1.5 1.5 0 0 1 5 15.76Z" fill="currentColor" opacity=".6" />
  </svg>
);

interface HeaderProps {
  solanaStatus: SolanaStatus;
  refreshStatus: () => void;
  currentPath: string;
  onNavigate: (path: string) => void;
  openAdminModal: () => void;
  currentUser: UserAccount | null;
  onLogout: () => void | Promise<void>;
}

const navClass = (active: boolean) => `shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold transition-colors decoration-none ${active ? 'bg-[#14F195]/10 text-[#14F195]' : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'}`;
const mobileNavClass = (active: boolean) => `w-full rounded-xl px-4 py-3 text-right text-sm font-bold transition-colors ${active ? 'border border-[#14F195]/25 bg-[#14F195]/[0.07] text-[#14F195]' : 'border border-white/[0.06] bg-white/[0.025] text-slate-200 hover:bg-white/[0.06]'}`;

type HeaderAuthSession = {
  data: { user?: { email?: string | null; name?: string | null } } | null;
  isPending: boolean;
};

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate, openAdminModal, currentUser, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const handleNav = (path: string) => { setMobileMenuOpen(false); onNavigate(path); };
  const canManageShowcase = currentUser?.role === 'admin' || currentUser?.role === 'superadmin';
  const authSession = authClient.useSession() as unknown as HeaderAuthSession;
  const isAuthenticated = Boolean(authSession.data?.user);
  const displayName = currentUser?.fullName || authSession.data?.user?.name || authSession.data?.user?.email || 'حساب کاربری';
  const blogActive = currentPath === '/blog' || currentPath.startsWith('/article/');

  return (
    <header className="relative z-40 w-full border-b border-white/[0.06] bg-[#08080f]/95" dir="rtl">
      <div className="mx-auto max-w-7xl px-3 py-2 sm:px-5 lg:px-8">
        <div className="flex min-h-[68px] items-center justify-between gap-3">
          <a href="/" onClick={event => { if (!event.ctrlKey && !event.metaKey && event.button === 0) { event.preventDefault(); handleNav('/'); } }} aria-label="صفحه اصلی سولمینت" className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195]">
            <span className="relative flex h-11 w-11 shrink-0 items-center justify-center">
              <img src="/assets/solmint-mascot-solana-coin.webp?v=2" alt="لوگوی سولمینت" width="60" height="60" decoding="async" className="absolute left-1/2 top-1/2 h-[60px] w-[60px] -translate-x-1/2 -translate-y-[54%] object-contain transition-transform group-hover:scale-105" />
            </span>
            <span className="hidden flex-col sm:flex"><span className="text-base font-black tracking-tight text-white">سولمینت</span><span className="font-mono text-[9px] font-bold uppercase tracking-[.18em] text-[#14F195]">Solmint Pay</span></span>
          </a>

          <nav data-header-primary-nav aria-label="منوی اصلی" className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.025] p-1 lg:flex">
            <a data-nav-key="home" href="/" onClick={event => { if (!event.ctrlKey && !event.metaKey && event.button === 0) { event.preventDefault(); handleNav('/'); } }} className={navClass(currentPath === '/')}>خانه</a>
            <a data-nav-key="pay" href="/solmint-pay" onClick={event => { if (!event.ctrlKey && !event.metaKey && event.button === 0) { event.preventDefault(); handleNav('/solmint-pay'); } }} className={navClass(currentPath === '/solmint-pay')}>درگاه پرداخت</a>
            <a data-nav-key="api" href="/api-docs/" className={navClass(currentPath.startsWith('/api-docs'))}>مستندات API</a>
            <a data-nav-key="wallet" href="/solana-wallet" onClick={event => { if (!event.ctrlKey && !event.metaKey && event.button === 0) { event.preventDefault(); handleNav('/solana-wallet'); } }} className={navClass(currentPath === '/solana-wallet')}>کیف پول سولانا</a>
            <a data-nav-key="price" href="/solana-price" onClick={event => { if (!event.ctrlKey && !event.metaKey && event.button === 0) { event.preventDefault(); handleNav('/solana-price'); } }} className={navClass(currentPath === '/solana-price')}>قیمت سولانا</a>
            <a data-nav-key="blog" href="/blog" onClick={event => { if (!event.ctrlKey && !event.metaKey && event.button === 0) { event.preventDefault(); handleNav('/blog'); } }} className={`${navClass(blogActive)} inline-flex items-center gap-1.5`}><BookOpen className="h-3.5 w-3.5" aria-hidden="true" />وبلاگ</a>
          </nav>

          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <a data-nav-key="merchant-login" href="/pay" className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#14F195] px-4 py-2 text-xs font-black text-[#04130d] shadow-[0_8px_24px_rgba(20,241,149,.12)] transition hover:-translate-y-0.5 hover:bg-[#55f7b3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195]">
              ورود پذیرندگان <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            {currentUser ? (
              <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-slate-300">
                {canManageShowcase && <button onClick={() => handleNav('/showcase-admin')} title="مدیریت نمایش اپلیکیشن" aria-label="مدیریت نمایش اپلیکیشن" className="rounded-lg p-1.5 text-[#14F195] hover:bg-[#14F195]/10"><Smartphone className="h-4 w-4" aria-hidden="true" /></button>}
                <button onClick={openAdminModal} className="flex items-center gap-1.5 font-bold hover:text-white"><ShieldCheck className="h-4 w-4 text-slate-400" aria-hidden="true" /><span>{currentUser.fullName}</span></button>
                <button onClick={() => void onLogout()} title="خروج از حساب" aria-label="خروج از حساب" className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-rose-400"><LogOut className="h-3.5 w-3.5" aria-hidden="true" /></button>
              </div>
            ) : isAuthenticated ? (
              <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-slate-300"><User className="h-4 w-4 text-slate-400" aria-hidden="true" /><span className="max-w-28 truncate font-bold">{displayName}</span><button onClick={() => void onLogout()} title="خروج از حساب" aria-label="خروج از حساب" className="rounded-lg p-1.5 text-slate-400 hover:text-rose-400"><LogOut className="h-3.5 w-3.5" aria-hidden="true" /></button></div>
            ) : (
              <button onClick={openAdminModal} title="ورود مدیریت سایت" aria-label="ورود مدیریت سایت" className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-2.5 text-slate-400 transition hover:text-white"><User className="h-4 w-4" aria-hidden="true" /></button>
            )}
          </div>

          <button onClick={() => setMobileMenuOpen(value => !value)} aria-label={mobileMenuOpen ? 'بستن منوی اصلی' : 'باز کردن منوی اصلی'} aria-expanded={mobileMenuOpen} className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195] lg:hidden">{mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
        </div>

        <div className="border-t border-white/[0.06]">
          <HeaderMarketTicker />
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/[0.07] py-4 lg:hidden">
            <nav aria-label="منوی موبایل" className="grid gap-2">
              <button data-nav-key="home" onClick={() => handleNav('/')} className={mobileNavClass(currentPath === '/')}>خانه</button>
              <button data-nav-key="pay" onClick={() => handleNav('/solmint-pay')} className={mobileNavClass(currentPath === '/solmint-pay')}>معرفی درگاه پرداخت</button>
              <a data-nav-key="api" href="/api-docs/" className={mobileNavClass(currentPath.startsWith('/api-docs'))}>مستندات API</a>
              <button data-nav-key="wallet" onClick={() => handleNav('/solana-wallet')} className={mobileNavClass(currentPath === '/solana-wallet')}>کیف پول سولانا</button>
              <button data-nav-key="price" onClick={() => handleNav('/solana-price')} className={mobileNavClass(currentPath === '/solana-price')}>قیمت سولانا</button>
              <button data-nav-key="blog" onClick={() => handleNav('/blog')} className={mobileNavClass(blogActive)}>وبلاگ و آموزش‌ها</button>
              <a data-nav-key="merchant-login" href="/pay" className="mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#14F195] px-4 py-3 text-sm font-black text-[#04130d]">ورود به پنل پذیرندگان <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
              {currentUser ? (
                <div className="mt-2 flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3"><button onClick={openAdminModal} className="flex items-center gap-2 text-xs font-bold text-slate-200"><ShieldCheck className="h-4 w-4 text-slate-400" /><span>{currentUser.fullName}</span></button><button onClick={() => void onLogout()} title="خروج از حساب" aria-label="خروج از حساب" className="p-1 text-slate-400 hover:text-rose-400"><LogOut className="h-4 w-4" /></button></div>
              ) : !isAuthenticated ? (
                <button onClick={() => { setMobileMenuOpen(false); openAdminModal(); }} title="ورود مدیریت سایت" className="mt-1 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 text-xs font-bold text-slate-400">ورود مدیریت سایت</button>
              ) : <div className="mt-2 flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-xs text-slate-300"><span>{displayName}</span><button onClick={() => void onLogout()} title="خروج از حساب" aria-label="خروج از حساب" className="p-1 text-slate-400 hover:text-rose-400"><LogOut className="h-4 w-4" /></button></div>}
              {currentUser && canManageShowcase && <button onClick={() => handleNav('/showcase-admin')} className="rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 text-right text-xs font-bold text-slate-400"><Smartphone className="mr-2 inline h-4 w-4" />مدیریت نمایش اپلیکیشن</button>}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
