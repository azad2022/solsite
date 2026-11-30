import React from 'react';
import { ArrowLeft, Wallet } from 'lucide-react';

interface HeroSectionProps { onExploreFeatures: () => void; }

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreFeatures }) => (
  <section className="relative overflow-hidden border-b border-white/5 py-14 sm:py-20" aria-labelledby="hero-title">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-7 text-center">
        <span className="inline-flex rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-xs font-bold text-emerald-300">درگاه پرداخت رمزارزی برای کسب‌وکارها</span>
        <h1 id="hero-title" className="text-3xl font-black leading-[1.5] tracking-tight text-white sm:text-5xl">درگاه پرداخت ارز دیجیتال <span className="text-emerald-300">Solmint Pay</span></h1>
        <p className="mx-auto max-w-3xl text-sm leading-8 text-slate-300 sm:text-base"><strong>سولمینت پی</strong> ابزار دریافت و مدیریت پرداخت رمزارزی روی شبکه سولاناست؛ با امکاناتی برای لینک پرداخت، فاکتور، صفحه پرداخت میزبانی‌شده و اتصال فنی از طریق API و وب‌هوک.</p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a href="/solmint-pay" className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-7 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg shadow-emerald-500/15 transition hover:bg-emerald-300">معرفی کامل درگاه پرداخت <ArrowLeft size={17} /></a>
          <button type="button" onClick={onExploreFeatures} className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-6 py-3.5 text-sm font-bold text-slate-200 transition hover:bg-white/10"><Wallet size={17} />مشاهده ابزارهای سولانا</button>
        </div>
      </div>
    </div>
  </section>
);
