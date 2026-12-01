import React from 'react';
import { ArrowUpLeft, Coins, Image, Layers3, Wallet } from 'lucide-react';

const roadmap = [
  {
    icon: Wallet,
    eyebrow: 'محصول مکمل',
    title: 'کیف پول سولانا',
    description: 'صفحه معرفی کیف پول غیرامانی سولمینت به‌عنوان بخش مکمل اکوسیستم باقی می‌ماند؛ تمرکز اصلی وب‌سایت در حال حاضر روی درگاه پرداخت است.',
    href: '/solana-wallet',
    action: 'آشنایی با کیف پول',
    planned: false,
  },
  {
    icon: Layers3,
    eyebrow: 'در نقشه راه',
    title: 'استودیو ساخت توکن و میم‌کوین',
    description: 'برنامه توسعه ابزار ساخت توکن SPL، تنظیمات عرضه و مدیریت Authorityها؛ این قابلیت هنوز به‌عنوان ابزار قابل استفاده در وب‌سایت منتشر نشده است.',
    planned: true,
  },
  {
    icon: Image,
    eyebrow: 'در نقشه راه',
    title: 'استودیو ساخت و مدیریت NFT',
    description: 'مسیر آینده برای ساخت، ثبت Metadata و مدیریت دارایی‌های NFT در اکوسیستم سولانا؛ تا زمان انتشار رسمی، قابلیت فعال محسوب نمی‌شود.',
    planned: true,
  },
  {
    icon: Coins,
    eyebrow: 'در نقشه راه',
    title: 'ابزارهای نقدینگی و DEX',
    description: 'بررسی ابزارهای پیشرفته‌تر شبکه سولانا مانند نقدینگی و عملیات مرتبط با استخرها؛ جزئیات و زمان انتشار پس از آماده‌شدن نسخه قابل استفاده اعلام خواهد شد.',
    planned: true,
  },
];

export const AppFeaturesSection: React.FC = () => (
  <section id="app-features" className="relative overflow-hidden border-b border-white/[0.06] py-16 sm:py-20" aria-labelledby="ecosystem-roadmap-title" dir="rtl">
    <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#9945FF]/[0.08] blur-[100px]" aria-hidden="true" />
    <div className="relative mx-auto max-w-7xl space-y-9 px-4 sm:px-6 lg:px-8">
      <header className="max-w-3xl space-y-4">
        <span className="inline-flex rounded-full border border-violet-300/20 bg-violet-300/[0.06] px-3 py-1.5 text-[11px] font-extrabold text-violet-200">اکوسیستم و نقشه راه</span>
        <h2 id="ecosystem-roadmap-title" className="text-3xl font-black leading-[1.45] text-white sm:text-4xl">امروز یک درگاه پرداخت واقعی؛ فردا ابزارهای بیشتر سولانا</h2>
        <p className="text-sm leading-8 text-slate-400 sm:text-base">در حال حاضر Solmint Pay محصول عملیاتی و محور اصلی وب‌سایت است. کیف پول در جایگاه محصول مکمل معرفی می‌شود و ابزارهای ساخت توکن، میم‌کوین، NFT و نقدینگی در نقشه راه توسعه قرار دارند؛ نه در فهرست قابلیت‌های فعال امروز.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {roadmap.map(({ icon: Icon, eyebrow, title, description, href, action, planned }) => (
          <article key={title} className={`solmint-home-feature-card flex min-h-full flex-col rounded-2xl border p-5 transition-colors ${planned ? 'border-white/[0.08] bg-[#101725]/55' : 'border-[#14F195]/20 bg-[#14F195]/[0.035]'}`}>
            <div className="flex items-center justify-between gap-3">
              <span className={`text-[11px] font-extrabold ${planned ? 'text-slate-400' : 'text-[#14F195]'}`}>{eyebrow}</span>
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl border ${planned ? 'border-white/[0.08] bg-white/[0.03] text-slate-300' : 'border-[#14F195]/15 bg-[#14F195]/[0.07] text-[#14F195]'}`}><Icon className="h-5 w-5" aria-hidden="true" /></span>
            </div>
            <h3 className="mt-5 text-lg font-black text-white">{title}</h3>
            <p className="mt-3 flex-1 text-xs leading-7 text-slate-400">{description}</p>
            {href ? <a href={href} className="mt-5 inline-flex items-center gap-2 text-xs font-extrabold text-[#14F195] hover:text-white">{action} <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" /></a> : <p className="mt-5 border-t border-white/[0.07] pt-4 text-[11px] font-bold text-slate-500">هنوز منتشر نشده است</p>}
          </article>
        ))}
      </div>

      <p className="rounded-xl border border-white/[0.07] bg-black/15 px-4 py-3 text-xs leading-6 text-slate-500">برای جلوگیری از ابهام: تا زمانی که هر ابزار در محیط واقعی منتشر و آزمایش نشده باشد، آن را با برچسب «در نقشه راه» معرفی می‌کنیم و مسیر ساخت یا استفاده فعال برای آن نمایش نمی‌دهیم.</p>
    </div>
  </section>
);
