import React from 'react';
import { ArrowLeft, ArrowUpRight, FileText, Link2, Webhook, WalletCards } from 'lucide-react';

interface Props { onNavigate?: (path: string) => void; }

const features = [
  { icon: Link2, title: 'لینک پرداخت', description: 'ایجاد و اشتراک‌گذاری لینک پرداخت برای دریافت وجه از مشتری' },
  { icon: FileText, title: 'فاکتور و پرداخت', description: 'مدیریت فاکتورها و پیگیری وضعیت پرداخت در پنل پذیرنده' },
  { icon: Webhook, title: 'وب‌هوک و توسعه‌دهندگان', description: 'مشاهده رویدادهای پرداخت و مستندات API برای اتصال به سامانه‌ها' },
  { icon: WalletCards, title: 'پرداخت و تسویه روی سولانا', description: 'پشتیبانی محصول از دارایی‌های SOL، USDC و USDT در شبکه سولانا' },
];

export const SolmintPayHomeSection: React.FC<Props> = ({ onNavigate }) => (
  <section className="relative overflow-hidden border-y border-white/10 bg-gradient-to-br from-[#101827] via-[#0b1020] to-[#17102a] py-16 sm:py-20" aria-labelledby="solmint-pay-home-title" dir="rtl">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-xs font-bold text-emerald-300">محصول اصلی سولمینت</span>
        <h2 id="solmint-pay-home-title" className="mt-5 text-3xl font-black leading-tight text-white sm:text-5xl">درگاه پرداخت ارز دیجیتال <span className="text-emerald-300">Solmint Pay</span></h2>
        <p className="mt-5 text-sm leading-8 text-slate-300 sm:text-base">راهکار دریافت پرداخت رمزارزی برای کسب‌وکارها؛ با ابزارهایی برای ساخت لینک پرداخت، مدیریت فاکتور، پیگیری تراکنش‌ها و اتصال فنی از طریق API و وب‌هوک.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href="/solmint-pay" onClick={e => { if (onNavigate) { e.preventDefault(); onNavigate('/solmint-pay'); } }} className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-3.5 text-sm font-extrabold text-slate-950 transition hover:bg-emerald-300">آشنایی با درگاه پرداخت <ArrowLeft size={17} /></a>
          <a href="/pay" onClick={e => { if (onNavigate) { e.preventDefault(); onNavigate('/pay'); } }} className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10">ورود به پنل پذیرندگان <ArrowUpRight size={17} /></a>
        </div>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, description }) => <article key={title} className="rounded-2xl border border-white/10 bg-slate-950/45 p-5 text-right">
          <span className="inline-flex rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-emerald-300"><Icon size={21} /></span>
          <h3 className="mt-4 text-base font-bold text-white">{title}</h3>
          <p className="mt-2 text-xs leading-7 text-slate-400">{description}</p>
        </article>)}
      </div>
    </div>
  </section>
);

export const SolmintPayLandingPage: React.FC<Props> = ({ onNavigate }) => (
  <main className="min-h-[70vh] bg-[#08080f] py-12 text-slate-100 sm:py-16" dir="rtl">
    <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-4xl space-y-6 text-center">
        <span className="inline-flex rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-xs font-bold text-emerald-300">درگاه پرداخت رمزارزی سولمینت</span>
        <h1 className="text-3xl font-black leading-[1.5] text-white sm:text-5xl">درگاه پرداخت ارز دیجیتال <span className="text-emerald-300">Solmint Pay</span></h1>
        <p className="mx-auto max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">Solmint Pay ابزارهای دریافت و مدیریت پرداخت رمزارزی را در شبکه سولانا در اختیار پذیرندگان قرار می‌دهد. از لینک پرداخت و فاکتور تا صفحه پرداخت میزبانی‌شده، گزارش تراکنش‌ها و ابزارهای اتصال برنامه‌نویسی.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="/pay" onClick={e => { if (onNavigate) { e.preventDefault(); onNavigate('/pay'); } }} className="rounded-xl bg-emerald-400 px-7 py-3.5 text-sm font-extrabold text-slate-950 hover:bg-emerald-300">ورود به پنل Solmint Pay</a>
          <a href="/api-docs/" className="rounded-xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-bold text-white hover:bg-white/10">مستندات فنی API</a>
        </div>
      </header>
      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-label="قابلیت‌های درگاه پرداخت">
        {features.map(({ icon: Icon, title, description }) => <article key={title} className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
          <Icon className="text-emerald-300" size={25} /><h2 className="mt-4 text-lg font-bold text-white">{title}</h2><p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
        </article>)}
      </section>
      <section className="grid gap-8 rounded-3xl border border-white/10 bg-slate-900/55 p-6 sm:p-9 lg:grid-cols-2">
        <div><h2 className="text-2xl font-black text-white">پرداخت روی شبکه سولانا</h2><p className="mt-4 text-sm leading-8 text-slate-300">دارایی‌های پرداختی پیکربندی‌شده برای محصول شامل SOL، USDC و USDT روی شبکه سولانا هستند. انتخاب دارایی و وضعیت نهایی پرداخت باید مطابق جزئیات فاکتور و تأیید شبکه بررسی شود.</p></div>
        <div><h2 className="text-2xl font-black text-white">مناسب برای اتصال کسب‌وکار</h2><p className="mt-4 text-sm leading-8 text-slate-300">پنل پذیرندگان بخش‌هایی برای مدیریت پرداخت، فاکتور، مشتریان، وب‌هوک و مستندات توسعه‌دهندگان دارد. دسترسی هر قابلیت به وضعیت حساب و قراردادهای فعال محصول وابسته است.</p></div>
      </section>
      <section className="space-y-5">
        <h2 className="text-2xl font-black text-white">پرسش‌های متداول درباره Solmint Pay</h2>
        <div className="space-y-3">
          <details className="rounded-xl border border-white/10 bg-slate-900/60 p-5"><summary className="cursor-pointer font-bold text-white">Solmint Pay چیست؟</summary><p className="mt-3 text-sm leading-7 text-slate-300">درگاه پرداخت رمزارزی سولمینت برای ایجاد و مدیریت جریان دریافت پرداخت روی شبکه سولانا است.</p></details>
          <details className="rounded-xl border border-white/10 bg-slate-900/60 p-5"><summary className="cursor-pointer font-bold text-white">چه دارایی‌هایی پشتیبانی می‌شوند؟</summary><p className="mt-3 text-sm leading-7 text-slate-300">پیکربندی فعلی محصول شامل SOL، USDC و USDT روی شبکه سولانا است. پیش از هر پرداخت، دارایی و شبکه نمایش‌داده‌شده در فاکتور را بررسی کنید.</p></details>
          <details className="rounded-xl border border-white/10 bg-slate-900/60 p-5"><summary className="cursor-pointer font-bold text-white">چطور به پنل پذیرندگان دسترسی پیدا کنم؟</summary><p className="mt-3 text-sm leading-7 text-slate-300">از مسیر ورود به پنل استفاده کنید؛ بخش‌های مدیریتی پس از احراز هویت در دسترس قرار می‌گیرند.</p></details>
        </div>
      </section>
      <footer className="rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5 text-xs leading-7 text-slate-400">وضعیت فعال‌بودن هر قابلیت، شرایط پذیرش و جزئیات عملیاتی را در پنل و مستندات رسمی بررسی کنید. این صفحه وعده‌ای درباره مجوزهای حقوقی، پشتیبانی جغرافیایی، کارمزد یا تضمین تسویه ارائه نمی‌کند.</footer>
    </div>
  </main>
);
