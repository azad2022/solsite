import React from 'react';
import { ArrowLeft, BookOpen, CreditCard, ShieldCheck, Wallet } from 'lucide-react';

interface Props {
  onNavigate: (path: string) => void;
}

export const AppUserGuidePage: React.FC<Props> = ({ onNavigate }) => (
  <section className="mx-auto max-w-5xl space-y-9 px-4 py-14 sm:px-6 sm:py-20" dir="rtl" aria-labelledby="legacy-guide-title">
    <header className="mx-auto max-w-3xl space-y-5 text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-amber-300/[0.06] px-4 py-2 text-xs font-extrabold text-amber-200">
        <BookOpen className="h-4 w-4" aria-hidden="true" /> نسخه قدیمی در حال بازنگری
      </span>
      <h1 id="legacy-guide-title" className="text-3xl font-black leading-[1.5] text-white sm:text-5xl">راهنمای اپلیکیشن سولمینت</h1>
      <p className="text-sm leading-8 text-slate-300 sm:text-base">
        راهنمای قبلی شامل توضیحاتی درباره ابزارهایی بود که وضعیت انتشار و پشتیبانی فعلی آن‌ها باید دوباره بررسی شود. برای جلوگیری از ارائه آموزش نادرست، آن دستورالعمل‌ها موقتاً از دسترس خارج شده‌اند.
      </p>
    </header>

    <div className="rounded-3xl border border-white/[0.08] bg-[#101725]/75 p-6 sm:p-8">
      <h2 className="text-xl font-black text-white">در حال حاضر از کجا شروع کنید؟</h2>
      <p className="mt-3 text-sm leading-8 text-slate-400">
        محصول عملیاتی و محور اصلی وب‌سایت، درگاه پرداخت رمزارزی Solmint Pay است. کیف پول سولانا در جایگاه محصول مکمل اکوسیستم باقی می‌ماند. ابزارهای ساخت توکن، میم‌کوین و NFT تا زمان انتشار و آزمایش رسمی، قابلیت فعال محسوب نمی‌شوند.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <a href="/solmint-pay" className="group flex items-center gap-4 rounded-2xl border border-[#14F195]/20 bg-[#14F195]/[0.045] p-5 transition hover:border-[#14F195]/40">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#14F195]/10 text-[#14F195]"><CreditCard className="h-5 w-5" aria-hidden="true" /></span>
          <span className="min-w-0 flex-1"><strong className="block text-sm font-black text-white">معرفی Solmint Pay</strong><small className="mt-1 block text-xs leading-6 text-slate-400">آشنایی با درگاه پرداخت و مسیر استفاده</small></span>
          <ArrowLeft className="h-4 w-4 text-[#14F195] transition group-hover:-translate-x-1" aria-hidden="true" />
        </a>
        <a href="/solana-wallet" className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-black/10 p-5 transition hover:border-white/20">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] text-slate-200"><Wallet className="h-5 w-5" aria-hidden="true" /></span>
          <span className="min-w-0 flex-1"><strong className="block text-sm font-black text-white">کیف پول سولانا</strong><small className="mt-1 block text-xs leading-6 text-slate-400">محصول مکمل اکوسیستم سولمینت</small></span>
          <ArrowLeft className="h-4 w-4 text-slate-400 transition group-hover:-translate-x-1" aria-hidden="true" />
        </a>
      </div>
      <div className="mt-6 flex flex-col gap-3 border-t border-white/[0.07] pt-5 sm:flex-row">
        <a href="/pay" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#14F195] px-5 py-3 text-sm font-black text-[#04130d]">ورود به پنل پذیرندگان <ArrowLeft className="h-4 w-4" aria-hidden="true" /></a>
        <a href="/api-docs/" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.035] px-5 py-3 text-sm font-bold text-slate-200">مستندات API</a>
      </div>
    </div>

    <p className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-black/15 p-5 text-xs leading-7 text-slate-500">
      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#14F195]" aria-hidden="true" />
      راهنماهای فنی پس از تطبیق با نسخه منتشرشده، قابلیت‌های فعال و آزمون عملی دوباره منتشر می‌شوند. تا آن زمان، این صفحه ادعایی درباره فعال‌بودن قابلیت‌های قدیمی ندارد.
    </p>
  </section>
);
