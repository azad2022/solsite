import React from 'react';
import { ArrowLeft, ArrowUpLeft, CheckCircle2, CreditCard, FileText, Link2, Webhook } from 'lucide-react';

interface HeroSectionProps {
  onExploreFeatures: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreFeatures }) => (
  <section className="relative isolate overflow-hidden border-b border-white/[0.06] py-12 sm:py-16 lg:py-20" aria-labelledby="hero-title" dir="rtl">
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute -right-36 -top-32 h-96 w-96 rounded-full bg-[#14F195]/10 blur-[110px]" />
      <div className="absolute -bottom-40 left-0 h-[28rem] w-[28rem] rounded-full bg-[#9945FF]/12 blur-[120px]" />
      <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: 'linear-gradient(rgba(148,163,184,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.16) 1px, transparent 1px)', backgroundSize: '56px 56px', maskImage: 'linear-gradient(to bottom, black, transparent 88%)' }} />
    </div>

    <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.03fr_.97fr] lg:gap-14 lg:px-8">
      <div className="max-w-2xl space-y-6 text-right">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#14F195]/25 bg-[#14F195]/[0.08] px-3.5 py-2 text-xs font-extrabold text-[#9af7ce]">
          <span className="relative flex h-2 w-2" aria-hidden="true"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#14F195] opacity-40" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#14F195]" /></span>
          محصول فعال سولمینت · Solmint Pay
        </div>

        <div className="space-y-4">
          <h1 id="hero-title" className="max-w-2xl text-4xl font-black leading-[1.45] tracking-tight text-white sm:text-5xl lg:text-[3.55rem]">
            درگاه پرداخت ارز دیجیتال
            <span className="block text-[#14F195]">با Solmint Pay ساده‌تر و شفاف‌تر</span>
          </h1>
          <p className="max-w-2xl text-sm leading-8 text-slate-300 sm:text-base sm:leading-9">
            درگاه پرداخت سولمینت برای کسب‌وکارهایی که می‌خواهند با لینک پرداخت و فاکتور، پرداخت روی شبکه سولانا دریافت کنند؛ همراه با ابزارهای پیگیری تراکنش و اتصال فنی از طریق API و وب‌هوک.
          </p>
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
          <a href="/pay" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#14F195] px-6 py-3.5 text-sm font-black text-[#04130d] shadow-[0_12px_36px_rgba(20,241,149,.17)] transition hover:-translate-y-0.5 hover:bg-[#55f7b3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080f]">
            ورود به پنل پذیرندگان <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href="/solmint-pay" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.045] px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#14F195]/35 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195]">
            معرفی کامل Solmint Pay <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.08] pt-5 text-xs text-slate-400">
          <span className="font-bold text-slate-300">دارایی‌های پیکربندی‌شده:</span>
          <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-[#14F195]" aria-hidden="true" />SOL</span>
          <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-[#14F195]" aria-hidden="true" />USDC</span>
          <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-[#14F195]" aria-hidden="true" />USDT</span>
          <span>روی شبکه Solana</span>
        </div>

        <button type="button" onClick={onExploreFeatures} className="inline-flex min-h-10 items-center gap-2 text-xs font-bold text-slate-400 underline decoration-white/20 underline-offset-4 transition hover:text-[#14F195] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195]">
          مسیر توسعه ابزارهای سولمینت را ببینید <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="relative mx-auto w-full max-w-[560px]">
        <div className="pointer-events-none absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-[#14F195]/12 via-transparent to-[#9945FF]/15 blur-2xl" aria-hidden="true" />
        <div className="relative overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#0c111d]/95 p-4 shadow-[0_28px_90px_rgba(0,0,0,.42)] backdrop-blur-xl sm:p-6">
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#14F195]/20 bg-[#14F195]/10 text-[#14F195]"><CreditCard className="h-5 w-5" aria-hidden="true" /></div>
              <div><p className="text-sm font-black text-white">Solmint Pay</p><p className="mt-1 text-[10px] text-slate-500">جریان نمونه دریافت پرداخت</p></div>
            </div>
            <span className="rounded-full border border-violet-400/20 bg-violet-400/[0.08] px-3 py-1.5 text-[10px] font-bold text-violet-200">نمای شماتیک</span>
          </div>

          <div className="mt-5 rounded-2xl border border-white/[0.08] bg-[#111a29] p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div><p className="text-[11px] font-bold text-slate-400">فرآیند دریافت وجه</p><p className="mt-2 text-lg font-black text-white sm:text-xl">از لینک تا پیگیری پرداخت</p></div>
              <div className="rounded-xl border border-[#14F195]/20 bg-[#14F195]/[0.07] p-2.5 text-[#14F195]"><Link2 className="h-5 w-5" aria-hidden="true" /></div>
            </div>
            <div className="mt-5 space-y-3">
              <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14F195]/10 text-xs font-black text-[#14F195]">۰۱</span>
                <div className="min-w-0 flex-1"><p className="text-xs font-bold text-white">ساخت لینک پرداخت یا فاکتور</p><p className="mt-1 text-[10px] text-slate-500">تعریف مبلغ و دارایی موردنظر</p></div>
                <FileText className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-400/10 text-xs font-black text-violet-200">۰۲</span>
                <div className="min-w-0 flex-1"><p className="text-xs font-bold text-white">ارسال جزئیات برای مشتری</p><p className="mt-1 text-[10px] text-slate-500">اشتراک‌گذاری مسیر پرداخت</p></div>
                <ArrowLeft className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-[#14F195]/20 bg-[#14F195]/[0.045] p-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#14F195]/10 text-xs font-black text-[#14F195]">۰۳</span>
                <div className="min-w-0 flex-1"><p className="text-xs font-bold text-white">پیگیری وضعیت پرداخت</p><p className="mt-1 text-[10px] text-slate-500">از پنل پذیرندگان و ابزارهای فنی</p></div>
                <Webhook className="h-4 w-4 shrink-0 text-[#14F195]" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 text-center"><Link2 className="mx-auto h-4 w-4 text-[#14F195]" aria-hidden="true" /><p className="mt-2 text-[10px] font-bold text-slate-300">لینک پرداخت</p></div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 text-center"><FileText className="mx-auto h-4 w-4 text-cyan-300" aria-hidden="true" /><p className="mt-2 text-[10px] font-bold text-slate-300">فاکتور</p></div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 text-center"><Webhook className="mx-auto h-4 w-4 text-violet-200" aria-hidden="true" /><p className="mt-2 text-[10px] font-bold text-slate-300">API و وب‌هوک</p></div>
          </div>
          <p className="mt-4 text-center text-[10px] leading-5 text-slate-500">این تصویر، نمایش شماتیک جریان کار است و آمار یا اطلاعات یک حساب واقعی را نشان نمی‌دهد.</p>
        </div>
      </div>
    </div>
  </section>
);
