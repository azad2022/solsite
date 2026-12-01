import React from 'react';
import { ArrowLeft, ArrowUpLeft, CheckCircle2, Coins, FileText, Link2, Webhook } from 'lucide-react';

interface Props { onNavigate?: (path: string) => void; }

const features = [
  { icon: Link2, title: 'لینک پرداخت', description: 'ساخت و اشتراک‌گذاری لینک برای دریافت وجه از مشتری، بدون نیاز به ساخت یک صفحه پرداخت اختصاصی از ابتدا.' },
  { icon: FileText, title: 'فاکتور و پرداخت', description: 'تعریف فاکتور، نمایش مبلغ و دارایی مورد انتظار و پیگیری وضعیت آن از پنل پذیرنده.' },
  { icon: Webhook, title: 'API و وب‌هوک', description: 'اتصال جریان پرداخت به وب‌سایت یا سامانه کسب‌وکار از طریق ابزارهای توسعه‌دهندگان و رویدادهای پرداخت.' },
  { icon: Coins, title: 'دارایی‌های شبکه سولانا', description: 'پیکربندی فعلی محصول برای پرداخت با SOL، USDC و USDT روی شبکه سولاناست.' },
];

const workflow = [
  { number: '۰۱', title: 'در پنل پذیرندگان شروع کنید', description: 'پس از ورود به پنل، امکانات در دسترس حساب و وضعیت فعال‌سازی آن را بررسی کنید.' },
  { number: '۰۲', title: 'لینک پرداخت یا فاکتور بسازید', description: 'اطلاعات موردنیاز پرداخت، مبلغ و دارایی مورد انتظار را مشخص کنید.' },
  { number: '۰۳', title: 'وضعیت پرداخت را پیگیری کنید', description: 'وضعیت پرداخت را در پنل دنبال کنید یا برای اتصال نرم‌افزاری از API و وب‌هوک استفاده کنید.' },
];

export const SolmintPayHomeSection: React.FC<Props> = () => (
  <section id="pay-overview" className="relative isolate overflow-hidden border-b border-white/[0.06] py-16 sm:py-20 lg:py-24" aria-labelledby="solmint-pay-home-title" dir="rtl">
    <div className="pointer-events-none absolute -left-40 top-16 -z-10 h-80 w-80 rounded-full bg-[#9945FF]/[0.07] blur-[100px]" aria-hidden="true" />
    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <header className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#14F195]/20 bg-[#14F195]/[0.06] px-3.5 py-2 text-[10px] font-extrabold text-[#9af7ce] sm:text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#14F195]" aria-hidden="true" />
          ابزارهای اصلی Solmint Pay
        </span>
        <h2 id="solmint-pay-home-title" className="mt-5 text-2xl font-black leading-[1.5] text-white sm:text-3xl lg:text-4xl">
          از ساخت درخواست تا پیگیری پرداخت؛
          <span className="block text-[#14F195]">یک جریان مشخص برای کسب‌وکار</span>
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-8 text-slate-400 sm:text-base sm:leading-9">
          Solmint Pay ابزارهای دریافت و مدیریت پرداخت رمزارزی را در کنار هم قرار می‌دهد. از لینک پرداخت و فاکتور شروع کنید و در صورت نیاز، جزئیات فنی اتصال را در مستندات API و وب‌هوک دنبال کنید.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a href="/pay" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#14F195] px-5 py-3 text-xs font-black text-[#04130d] transition duration-300 hover:-translate-y-0.5 hover:bg-[#6af8bd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195]">
            ورود به پنل پذیرندگان <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href="/api-docs/" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.035] px-5 py-3 text-xs font-bold text-slate-200 transition hover:border-[#14F195]/30 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195]">
            مستندات API <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, description }, index) => (
          <article key={title} className="solmint-home-feature-card group relative flex min-h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0e1522]/85 p-5 sm:p-6">
            <div className="absolute inset-x-5 top-0 h-px bg-gradient-to-l from-transparent via-[#14F195]/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#14F195]/15 bg-[#14F195]/[0.07] text-[#14F195] transition duration-300 group-hover:scale-105 group-hover:border-[#14F195]/30 group-hover:bg-[#14F195]/[0.12]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-mono text-[10px] font-bold text-slate-600">۰{index + 1}</span>
            </div>
            <h3 className="mt-5 text-base font-black text-white">{title}</h3>
            <p className="mt-2 flex-1 text-xs leading-7 text-slate-400">{description}</p>
          </article>
        ))}
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-white/[0.09] bg-gradient-to-br from-[#101d2b] via-[#0d1421] to-[#171126] p-5 sm:p-8 lg:mt-10">
        <div className="flex flex-col gap-3 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[10px] font-extrabold tracking-wide text-[#14F195]">جریان کار</span>
            <h3 className="mt-2 text-xl font-black text-white sm:text-2xl">سه گام برای مدیریت یک درخواست پرداخت</h3>
          </div>
          <p className="max-w-xl text-xs leading-7 text-slate-400">این مسیر نمای کلی محصول است؛ دسترسی به هر قابلیت بر اساس وضعیت حساب پذیرنده و پیکربندی فعال مشخص می‌شود.</p>
        </div>
        <div className="mt-6 grid gap-3 lg:grid-cols-3">
          {workflow.map((step, index) => (
            <article key={step.number} className="relative flex gap-4 rounded-2xl border border-white/[0.07] bg-black/15 p-4 sm:p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#14F195]/15 bg-[#14F195]/[0.07] text-xs font-black text-[#14F195]">{step.number}</span>
              <div className="min-w-0">
                <h4 className="text-sm font-extrabold text-white">{step.title}</h4>
                <p className="mt-2 text-xs leading-7 text-slate-400">{step.description}</p>
              </div>
              {index < workflow.length - 1 && <ArrowLeft className="absolute left-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-slate-600 lg:block" aria-hidden="true" />}
            </article>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#14F195]/15 bg-[#14F195]/[0.035] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-300">
          <span className="font-extrabold text-white">دارایی‌های پیکربندی‌شده فعلی</span>
          <span className="rounded-lg border border-white/[0.08] bg-black/15 px-2.5 py-1 font-mono text-[10px] font-bold" dir="ltr">SOL</span>
          <span className="rounded-lg border border-white/[0.08] bg-black/15 px-2.5 py-1 font-mono text-[10px] font-bold" dir="ltr">USDC</span>
          <span className="rounded-lg border border-white/[0.08] bg-black/15 px-2.5 py-1 font-mono text-[10px] font-bold" dir="ltr">USDT</span>
          <span className="text-[10px] text-slate-500">روی شبکه سولانا</span>
        </div>
        <a href="/solmint-pay" className="inline-flex min-h-9 shrink-0 items-center gap-1.5 text-xs font-extrabold text-[#14F195] transition hover:text-white">
          جزئیات کامل محصول <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);

export const SolmintPayLandingPage: React.FC<Props> = ({ onNavigate }) => (
  <div className="bg-[#08080f] py-12 text-slate-100 sm:py-16" dir="rtl" aria-label="معرفی درگاه پرداخت Solmint Pay">
    <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8">
      <header className="mx-auto max-w-4xl space-y-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#14F195]/25 bg-[#14F195]/[0.07] px-4 py-2 text-xs font-extrabold text-[#9af7ce]"><span className="h-2 w-2 rounded-full bg-[#14F195]" aria-hidden="true" />درگاه پرداخت رمزارزی برای کسب‌وکارها</span>
        <h1 className="text-3xl font-black leading-[1.45] text-white sm:text-5xl">درگاه پرداخت ارز دیجیتال <span className="text-[#14F195]">Solmint Pay</span></h1>
        <p className="mx-auto max-w-3xl text-sm leading-8 text-slate-300 sm:text-base">Solmint Pay ابزار دریافت و مدیریت پرداخت رمزارزی روی شبکه سولاناست. کسب‌وکار می‌تواند از لینک پرداخت و فاکتور برای شروع استفاده کند و در صورت نیاز، جریان پرداخت را از طریق API و وب‌هوک به سامانه خود متصل کند.</p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <a href="/pay" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#14F195] px-7 py-3.5 text-sm font-black text-[#04130d] transition hover:bg-[#55f7b3]">ورود به پنل پذیرندگان <ArrowLeft className="h-4 w-4" aria-hidden="true" /></a>
          <a href="/api-docs/" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-bold text-white transition hover:border-[#14F195]/30">مطالعه مستندات API <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /></a>
        </div>
      </header>

      <section id="pay-features" className="space-y-6" aria-labelledby="pay-features-title">
        <div className="max-w-3xl"><h2 id="pay-features-title" className="text-2xl font-black text-white sm:text-3xl">چه کارهایی با Solmint Pay انجام می‌شود؟</h2><p className="mt-3 text-sm leading-8 text-slate-400">قابلیت‌های اصلی درگاه برای ساخت، ارائه و پیگیری درخواست پرداخت در یک مسیر مشخص کنار هم قرار گرفته‌اند.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description }) => <article key={title} className="rounded-2xl border border-white/[0.09] bg-[#101725]/75 p-5"><Icon className="h-6 w-6 text-[#14F195]" aria-hidden="true" /><h3 className="mt-4 text-base font-black text-white">{title}</h3><p className="mt-2 text-xs leading-7 text-slate-400">{description}</p></article>)}
        </div>
      </section>

      <section className="grid gap-6 rounded-3xl border border-white/[0.09] bg-[#101725]/75 p-6 sm:p-8 lg:grid-cols-2" aria-labelledby="pay-network-title">
        <div><h2 id="pay-network-title" className="text-xl font-black text-white sm:text-2xl">پرداخت روی شبکه سولانا</h2><p className="mt-4 text-sm leading-8 text-slate-300">دارایی‌های پیکربندی‌شده فعلی شامل SOL، USDC و USDT روی شبکه سولانا هستند. پرداخت‌کننده باید دارایی و شبکه نمایش‌داده‌شده در درخواست پرداخت را پیش از ارسال تراکنش بررسی کند.</p></div>
        <div><h2 className="text-xl font-black text-white sm:text-2xl">برای کسب‌وکار و تیم فنی</h2><p className="mt-4 text-sm leading-8 text-slate-300">برای شروع می‌توانید از پنل پذیرندگان و جریان لینک پرداخت یا فاکتور استفاده کنید. در سناریوهای فنی‌تر، مستندات API و رویدادهای وب‌هوک مسیر اتصال محصول را توضیح می‌دهند.</p></div>
      </section>

      <section className="space-y-5" aria-labelledby="pay-faq-title">
        <div><h2 id="pay-faq-title" className="text-2xl font-black text-white sm:text-3xl">پرسش‌های متداول Solmint Pay</h2><p className="mt-2 text-sm leading-7 text-slate-400">پاسخ‌های کوتاه برای آشنایی اولیه با درگاه پرداخت.</p></div>
        <div className="space-y-3">
          <details className="rounded-2xl border border-white/[0.09] bg-[#101725]/65 p-5"><summary className="cursor-pointer font-bold text-white">Solmint Pay چیست؟</summary><p className="mt-3 text-sm leading-7 text-slate-300">درگاه پرداخت رمزارزی سولمینت برای ایجاد و مدیریت درخواست‌های پرداخت روی شبکه سولاناست؛ با ابزارهایی مانند لینک پرداخت، فاکتور، پنل پذیرندگان و اتصال API/وب‌هوک.</p></details>
          <details className="rounded-2xl border border-white/[0.09] bg-[#101725]/65 p-5"><summary className="cursor-pointer font-bold text-white">چه دارایی‌هایی در حال حاضر پیکربندی شده‌اند؟</summary><p className="mt-3 text-sm leading-7 text-slate-300">SOL، USDC و USDT روی شبکه سولانا. پیش از پرداخت، دارایی و شبکه را با اطلاعات نمایش‌داده‌شده در درخواست پرداخت تطبیق دهید.</p></details>
          <details className="rounded-2xl border border-white/[0.09] bg-[#101725]/65 p-5"><summary className="cursor-pointer font-bold text-white">آیا برای ساخت لینک پرداخت باید برنامه‌نویسی بلد باشم؟</summary><p className="mt-3 text-sm leading-7 text-slate-300">جریان لینک پرداخت و فاکتور از پنل پذیرندگان در دسترس است. برای اتصال مستقیم به سایت یا نرم‌افزار کسب‌وکار، مستندات API و وب‌هوک مسیر فنی را توضیح می‌دهد.</p></details>
          <details className="rounded-2xl border border-white/[0.09] bg-[#101725]/65 p-5"><summary className="cursor-pointer font-bold text-white">آیا ساخت میم‌کوین و NFT هم اکنون فعال است؟</summary><p className="mt-3 text-sm leading-7 text-slate-300">خیر. ابزارهای ساخت توکن، میم‌کوین و NFT در مسیر توسعه آتی اکوسیستم سولمینت قرار دارند و در حال حاضر نباید آن‌ها را قابلیت قابل استفاده محصول در نظر گرفت.</p></details>
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-5 rounded-3xl border border-[#14F195]/15 bg-[#14F195]/[0.04] p-6 sm:flex-row sm:items-center sm:p-8">
        <div><h2 className="text-xl font-black text-white">می‌خواهید Solmint Pay را بررسی کنید؟</h2><p className="mt-2 text-sm leading-7 text-slate-400">وارد پنل پذیرندگان شوید یا ابتدا جزئیات فنی اتصال را مطالعه کنید.</p></div>
        <a href="/pay" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[#14F195] px-5 py-3 text-sm font-black text-[#04130d]">ورود به پنل <ArrowLeft className="h-4 w-4" aria-hidden="true" /></a>
      </section>

      <p className="rounded-2xl border border-white/[0.07] bg-black/15 p-5 text-xs leading-7 text-slate-500">وضعیت فعال‌بودن هر قابلیت، شرایط پذیرش و جزئیات عملیاتی را در پنل و مستندات رسمی بررسی کنید. این صفحه وعده‌ای درباره مجوزهای حقوقی، پشتیبانی جغرافیایی، کارمزد یا تضمین تسویه ارائه نمی‌کند.</p>
    </div>
  </div>
);
