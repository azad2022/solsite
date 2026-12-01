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

export const SolmintPayHomeSection: React.FC<Props> = ({ onNavigate }) => (
  <section id="pay-overview" className="relative overflow-hidden border-b border-white/[0.06] py-16 sm:py-20" aria-labelledby="solmint-pay-home-title" dir="rtl">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[.95fr_1.05fr] lg:items-start lg:gap-14">
        <div className="space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#14F195]/20 bg-[#14F195]/[0.06] px-3 py-1.5 text-[11px] font-extrabold text-[#14F195]">محصول اصلی و فعال سولمینت</span>
          <h2 id="solmint-pay-home-title" className="text-3xl font-black leading-[1.45] text-white sm:text-4xl">یک مسیر روشن برای دریافت پرداخت رمزارزی</h2>
          <p className="text-sm leading-8 text-slate-300 sm:text-base">Solmint Pay جریان دریافت پرداخت را برای کسب‌وکارها متمرکز می‌کند: از ساخت لینک و فاکتور تا مشاهده وضعیت و اتصال فنی. هدف این صفحه آن است که قبل از ورود به پنل، دقیقاً بدانید محصول چه کاری انجام می‌دهد.</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a href="/pay" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#14F195] px-5 py-3 text-sm font-black text-[#04130d] transition hover:bg-[#55f7b3]">ورود به پنل پذیرندگان <ArrowLeft className="h-4 w-4" aria-hidden="true" /></a>
            <a href="/api-docs/" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.035] px-5 py-3 text-sm font-bold text-slate-200 transition hover:border-[#14F195]/30 hover:text-white">مستندات API <ArrowUpLeft className="h-4 w-4" aria-hidden="true" /></a>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-2xl border border-white/[0.09] bg-[#101725]/75 p-5 transition hover:border-[#14F195]/25">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#14F195]/15 bg-[#14F195]/[0.07] text-[#14F195]"><Icon className="h-5 w-5" aria-hidden="true" /></span>
              <h3 className="mt-4 text-base font-black text-white">{title}</h3>
              <p className="mt-2 text-xs leading-7 text-slate-400">{description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-12 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#111b29] via-[#0d1421] to-[#141126] p-6 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div><span className="text-[11px] font-extrabold text-[#14F195]">از شروع تا پیگیری</span><h3 className="mt-2 text-xl font-black text-white sm:text-2xl">فرآیند کار با Solmint Pay</h3></div>
          <p className="max-w-xl text-xs leading-7 text-slate-400">جزئیات در دسترس ممکن است بر اساس وضعیت حساب پذیرنده و پیکربندی محصول متفاوت باشد.</p>
        </div>
        <div className="mt-7 grid gap-3 lg:grid-cols-3">
          {workflow.map(step => <div key={step.number} className="flex gap-4 rounded-2xl border border-white/[0.07] bg-black/15 p-5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#14F195]/10 text-xs font-black text-[#14F195]">{step.number}</span>
            <div><h4 className="text-sm font-extrabold text-white">{step.title}</h4><p className="mt-2 text-xs leading-7 text-slate-400">{step.description}</p></div>
          </div>)}
        </div>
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
