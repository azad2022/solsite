import React from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowUpLeft,
  Blocks,
  CheckCircle2,
  Code2,
  CreditCard,
  FileText,
  Link2,
  RadioTower,
  ShieldCheck,
  Sparkles,
  Webhook,
} from 'lucide-react';
import type { Article } from '../types';
import { MarketTicker } from './MarketTicker';
const AppFeaturesSection = React.lazy(() => import('./AppFeaturesSection').then(module => ({ default: module.AppFeaturesSection })));
const FaqSection = React.lazy(() => import('./FaqSection').then(module => ({ default: module.FaqSection })));
const LatestArticlesSection = React.lazy(() => import('./LatestArticlesSection').then(module => ({ default: module.LatestArticlesSection })));
const SecuritySection = React.lazy(() => import('./SecuritySection').then(module => ({ default: module.SecuritySection })));

interface HomeExperienceProps {
  articles: Article[];
  setArticles: React.Dispatch<React.SetStateAction<Article[]>>;
  onGoToBlog: () => void;
  onNavigate: (path: string) => void;
  onExploreFeatures: () => void;
}

const capabilities = [
  {
    icon: Link2,
    index: '01',
    title: 'لینک پرداخت',
    description: 'یک درخواست پرداخت بسازید و لینک آن را در کانال ارتباطی دلخواه با مشتری به اشتراک بگذارید.',
    tag: 'بدون نیاز به صفحه‌پرداخت اختصاصی',
  },
  {
    icon: FileText,
    index: '02',
    title: 'فاکتور و جزئیات پرداخت',
    description: 'مبلغ، دارایی و اطلاعات مورد انتظار را در قالب یک درخواست مشخص ارائه کنید و نتیجه را پیگیری کنید.',
    tag: 'جزئیات روشن برای پرداخت‌کننده',
  },
  {
    icon: Webhook,
    index: '03',
    title: 'API و وب‌هوک',
    description: 'جریان پرداخت را متناسب با امکانات فعال حساب به وب‌سایت یا نرم‌افزار کسب‌وکار متصل کنید.',
    tag: 'برای تیم‌های فنی و توسعه‌دهندگان',
  },
];

const workflow = [
  { number: '۰۱', title: 'درخواست را ایجاد کنید', detail: 'از پنل پذیرندگان، لینک پرداخت یا فاکتور بسازید.' },
  { number: '۰۲', title: 'برای مشتری بفرستید', detail: 'مبلغ، دارایی و شبکه مورد انتظار را در اختیار پرداخت‌کننده قرار دهید.' },
  { number: '۰۳', title: 'وضعیت را پیگیری کنید', detail: 'نتیجه را در پنل ببینید یا از API و وب‌هوک استفاده کنید.' },
];

const audiences = [
  { icon: CreditCard, title: 'کسب‌وکارهای آنلاین', detail: 'برای دریافت وجه سفارش‌ها و ارائه یک مسیر پرداخت مشخص به مشتری' },
  { icon: Blocks, title: 'ارائه‌دهندگان خدمات', detail: 'برای ارسال درخواست پرداخت یا فاکتور در ارتباط با مشتریان' },
  { icon: Code2, title: 'تیم‌های محصول و فنی', detail: 'برای اتصال جریان پرداخت به فرایندهای نرم‌افزاری موجود' },
];

const goToPayPage = (event: React.MouseEvent<HTMLAnchorElement>, onNavigate: (path: string) => void) => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  onNavigate('/solmint-pay');
};

const paymentAssets = [
  { symbol: 'SOL', logo: '/assets/crypto/solana-color-v3.svg' },
  { symbol: 'USDC', logo: '/assets/crypto/usdc.svg' },
  { symbol: 'USDT', logo: '/assets/crypto/usdt.svg' },
];

const HeroVisual: React.FC = () => (
  <div className="solmint-3d-scene relative mx-auto w-full max-w-[700px]" role="img" aria-label="درگاه پرداخت Solmint Pay با پشتیبانی از دارایی‌های شبکه سولانا">
    <div className="solmint-3d-scene__grid" aria-hidden="true" />
    <div className="solmint-3d-scene__aura" aria-hidden="true" />
    <div className="solmint-3d-orbit solmint-3d-orbit--outer" aria-hidden="true"><span /></div>
    <div className="solmint-3d-orbit solmint-3d-orbit--inner" aria-hidden="true"><span /></div>
    <div className="solmint-3d-platform" aria-hidden="true" />
    {paymentAssets.map((asset, index) => (
      <div key={asset.symbol} className={'solmint-3d-coin solmint-3d-coin--' + asset.symbol.toLowerCase()} aria-hidden="true">
        <img src={asset.logo} alt="" width="42" height="42" />
        <span>{asset.symbol}</span>
      </div>
    ))}

    <div className="solmint-3d-payment-card" dir="rtl">
      <div className="solmint-3d-payment-card__top">
        <div className="flex items-center gap-3">
          <span className="solmint-3d-payment-card__logo"><CreditCard className="h-5 w-5" aria-hidden="true" /></span>
          <div>
            <p className="text-sm font-black text-white">Solmint Pay</p>
            <p className="mt-1 text-[10px] text-slate-400">درگاه دریافت رمزارز</p>
          </div>
        </div>
        <span className="solmint-3d-payment-card__badge">پرداخت روی سولانا</span>
      </div>

      <div className="solmint-3d-payment-card__body">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-bold text-slate-400">دارایی پرداخت</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14F195]/20 bg-[#14F195]/[0.07] px-2.5 py-1 text-[10px] font-bold text-[#9af7ce]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#14F195]" aria-hidden="true" />
            شبکه Solana
          </span>
        </div>

        <div className="solmint-3d-payment-assets mt-4">
          {paymentAssets.map(asset => (
            <div key={asset.symbol} className="solmint-3d-payment-asset" dir="ltr">
              <img src={asset.logo} alt="" width="30" height="30" />
              <b>{asset.symbol}</b>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl border border-white/[0.08] bg-black/20 px-3.5 py-3">
          <span className="text-[11px] text-slate-400">مدیریت درخواست‌ها</span>
          <span className="flex items-center gap-2 text-xs font-extrabold text-white">
            <ShieldCheck className="h-4 w-4 text-[#14F195]" aria-hidden="true" />
            پنل پذیرندگان
          </span>
        </div>
        <div className="mt-5 flex items-center gap-2" aria-hidden="true">
          <span className="h-1.5 flex-1 rounded-full bg-gradient-to-l from-[#14F195] to-[#14F195]" />
          <span className="h-1.5 flex-1 rounded-full bg-gradient-to-l from-[#14F195]/65 to-[#14F195]/65" />
          <span className="h-1.5 flex-1 rounded-full bg-white/10" />
        </div>
        <div className="mt-2 flex items-center justify-between text-[9px] text-slate-500">
          <span>ساخت لینک</span><span>پرداخت مشتری</span><span>پیگیری نتیجه</span>
        </div>
      </div>
      <div className="solmint-3d-payment-card__bottom">
        <span className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-300"><Activity className="h-3.5 w-3.5 text-[#14F195]" />مدیریت پرداخت در یک مسیر</span>
        <span className="font-mono text-[9px] text-slate-500" dir="ltr">SOLMINT / PAY</span>
      </div>
    </div>

    <div className="solmint-3d-float solmint-3d-float--api" aria-hidden="true">
      <span className="solmint-3d-float__icon"><Webhook className="h-4 w-4" /></span>
      <span><b>API & Webhooks</b><small>اتصال نرم‌افزاری</small></span>
    </div>
    <div className="solmint-3d-float solmint-3d-float--network" aria-hidden="true">
      <span className="solmint-3d-float__icon"><Activity className="h-4 w-4" /></span>
      <span><b>Solana Network</b><small>SOL · USDC · USDT</small></span>
    </div>
    <div className="solmint-3d-scene__caption" aria-hidden="true">SOLANA PAYMENT / SOLMINT PAY</div>
  </div>
);

export const HomeExperience: React.FC<HomeExperienceProps> = ({
  articles,
  setArticles,
  onGoToBlog,
  onNavigate,
  onExploreFeatures,
}) => (
  <div className="solmint-home-experience" dir="rtl">
    <section className="solmint-home-hero relative isolate overflow-hidden" aria-labelledby="solmint-home-title">
      <div className="solmint-home-hero__mesh" aria-hidden="true" />
      <div className="solmint-home-hero__glow solmint-home-hero__glow--green" aria-hidden="true" />
      <div className="solmint-home-hero__glow solmint-home-hero__glow--violet" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1fr_1.04fr] lg:gap-10 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="relative z-10 max-w-2xl text-right order-2 lg:order-1">
          <div className="solmint-home-eyebrow">
            <span className="solmint-home-eyebrow__dot" />
            <span>Solmint Pay · درگاه پرداخت رمزارزی روی سولانا</span>
            <Sparkles className="h-3.5 w-3.5 text-[#14F195]" aria-hidden="true" />
          </div>
          <h1 id="solmint-home-title" className="solmint-home-title mt-7">
            درگاه پرداخت رمزارزی
            <span>برای کسب‌وکار شما</span>
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-8 text-slate-300 sm:text-base sm:leading-9">
            با <strong className="font-extrabold text-white">Solmint Pay</strong> لینک پرداخت یا فاکتور بسازید، برای مشتری ارسال کنید و وضعیت درخواست‌ها را از پنل پذیرندگان پیگیری کنید. برای یکپارچگی نرم‌افزاری، API و وب‌هوک هم در دسترس است.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="/pay" className="solmint-home-primary-cta">
              ورود به پنل پذیرندگان <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="/solmint-pay" onClick={event => goToPayPage(event, onNavigate)} className="solmint-home-secondary-cta">
              آشنایی با امکانات <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <button type="button" onClick={onExploreFeatures} className="mt-4 inline-flex min-h-9 items-center gap-2 text-xs font-bold text-slate-400 transition hover:text-[#14F195] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195]">
            آشنایی با ابزارهای سولمینت <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-white/[0.09] pt-5">
            <span className="text-[11px] font-bold text-slate-400">دارایی‌های پرداخت</span>
            {paymentAssets.map(asset => (
              <span key={asset.symbol} className="solmint-home-asset" dir="ltr"><img src={asset.logo} alt="" width="18" height="18" />{asset.symbol}</span>
            ))}
            <a href="/api-docs/" className="mr-auto inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-400 transition hover:text-[#14F195]">مستندات API <ArrowUpLeft className="h-3.5 w-3.5" /></a>
          </div>
        </div>
        <div className="relative order-1 lg:order-2">
          <HeroVisual />
        </div>
      </div>
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 pb-8 sm:grid-cols-4 sm:px-6 lg:px-8 lg:pb-10">
        <div className="solmint-home-signal"><span className="solmint-home-signal__icon"><Link2 className="h-4 w-4" /></span><span><b>لینک پرداخت</b><small>ساخت و اشتراک درخواست</small></span></div>
        <div className="solmint-home-signal"><span className="solmint-home-signal__icon"><FileText className="h-4 w-4" /></span><span><b>فاکتور</b><small>جزئیات روشن پرداخت</small></span></div>
        <div className="solmint-home-signal"><span className="solmint-home-signal__icon"><Code2 className="h-4 w-4" /></span><span><b>API</b><small>اتصال به سامانه</small></span></div>
        <div className="solmint-home-signal"><span className="solmint-home-signal__icon"><RadioTower className="h-4 w-4" /></span><span><b>وب‌هوک</b><small>دریافت رویدادها</small></span></div>
      </div>
    </section>

    <MarketTicker />

    <section id="solmint-capabilities" className="solmint-home-section relative" aria-labelledby="solmint-capabilities-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="solmint-home-section-heading">
          <div>
            <span className="solmint-home-kicker">ابزارهای دریافت وجه</span>
            <h2 id="solmint-capabilities-title">هر آنچه برای مدیریت یک پرداخت لازم است</h2>
          </div>
          <p>از درخواست ساده‌ای که برای مشتری می‌فرستید تا اتصال فنی در محصول خودتان؛ ابزارهای اصلی در یک مسیر منسجم کنار هم قرار گرفته‌اند.</p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {capabilities.map(({ icon: Icon, index, title, description, tag }) => (
            <article key={index} className="solmint-home-capability-card">
              <div className="flex items-center justify-between gap-4">
                <span className="solmint-home-capability-icon"><Icon className="h-5 w-5" /></span>
                <span className="font-mono text-xs font-bold text-slate-600">{index}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="solmint-home-capability-tag"><CheckCircle2 className="h-3.5 w-3.5" />{tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="solmint-home-workflow relative overflow-hidden" aria-labelledby="solmint-workflow-title">
      <div className="solmint-home-workflow__glow" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
          <div>
            <span className="solmint-home-kicker">مسیر پرداخت</span>
            <h2 id="solmint-workflow-title" className="mt-3 text-3xl font-black leading-[1.5] text-white sm:text-4xl">از ایجاد درخواست تا پیگیری نتیجه</h2>
            <p className="mt-4 max-w-xl text-sm leading-8 text-slate-400">یک مسیر قابل فهم برای پذیرنده و پرداخت‌کننده؛ بدون پنهان‌کردن مبلغ، دارایی یا شبکه مورد انتظار.</p>
            <a href="/pay" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#14F195]/25 bg-[#14F195]/[0.07] px-4 py-3 text-xs font-extrabold text-[#8af4c3] transition hover:bg-[#14F195]/[0.13]">شروع از پنل پذیرندگان <ArrowLeft className="h-4 w-4" /></a>
          </div>
          <div className="solmint-home-steps">
            {workflow.map((step, index) => (
              <article key={step.number} className="solmint-home-step">
                <div className="solmint-home-step__number">{step.number}</div>
                <div className="min-w-0">
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
                {index < workflow.length - 1 && <span className="solmint-home-step__connector" aria-hidden="true" />}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="solmint-home-section" aria-labelledby="solmint-audience-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="solmint-home-section-heading">
          <div>
            <span className="solmint-home-kicker">برای چه کسانی؟</span>
            <h2 id="solmint-audience-title">برای کار واقعی، نه فقط نمایش فناوری</h2>
          </div>
          <p>ابزارهای Solmint Pay برای سناریوهای متفاوت دریافت رمزارز طراحی شده‌اند؛ از ارسال یک لینک ساده تا هماهنگ‌کردن رویداد پرداخت با نرم‌افزار.</p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {audiences.map(({ icon: Icon, title, detail }, index) => (
            <article key={title} className="solmint-home-audience-card">
              <span className="solmint-home-audience-card__index">0{index + 1}</span>
              <Icon className="h-6 w-6 text-[#14F195]" aria-hidden="true" />
              <h3>{title}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="solmint-home-developer relative overflow-hidden" aria-labelledby="solmint-developer-title">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8">
        <div>
          <span className="solmint-home-kicker">برای توسعه‌دهندگان</span>
          <h2 id="solmint-developer-title" className="mt-3 text-3xl font-black leading-[1.5] text-white sm:text-4xl">پرداخت را به جریان کاری محصول خود متصل کنید</h2>
          <p className="mt-5 max-w-xl text-sm leading-8 text-slate-300">برای سناریوهایی که نیاز به یکپارچگی دارند، مستندات API و وب‌هوک نقطه شروع تیم فنی است. پیش از پیاده‌سازی، محدوده قابلیت‌های فعال و قراردادهای هر endpoint را در مستندات رسمی بررسی کنید.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="/api-docs/" className="solmint-home-primary-cta">مطالعه مستندات API <ArrowUpLeft className="h-4 w-4" /></a>
            <a href="/pay" className="solmint-home-secondary-cta">ورود به پنل پذیرندگان <ArrowLeft className="h-4 w-4" /></a>
          </div>
        </div>
        <div className="solmint-home-dev-visual" aria-label="نمای اتصال API و وب‌هوک به جریان پرداخت">
          <div className="solmint-home-dev-visual__top"><span className="flex items-center gap-2"><Code2 className="h-4 w-4 text-[#14F195]" />Developer flow</span><span className="font-mono text-[10px] text-slate-500">SOLMINT / API</span></div>
          <div className="solmint-home-dev-visual__row"><span className="solmint-home-dev-visual__node">01</span><span><b>درخواست پرداخت</b><small>ایجاد از مسیر API یا پنل</small></span><span className="solmint-home-dev-visual__status">REQUEST</span></div>
          <div className="solmint-home-dev-visual__line" />
          <div className="solmint-home-dev-visual__row"><span className="solmint-home-dev-visual__node">02</span><span><b>پردازش و بررسی وضعیت</b><small>پیگیری درخواست و تراکنش</small></span><span className="solmint-home-dev-visual__status">STATUS</span></div>
          <div className="solmint-home-dev-visual__line" />
          <div className="solmint-home-dev-visual__row"><span className="solmint-home-dev-visual__node">03</span><span><b>رویداد وب‌هوک</b><small>هماهنگی با سامانه پذیرنده</small></span><span className="solmint-home-dev-visual__status">EVENT</span></div>
          <div className="solmint-home-dev-visual__foot"><span className="h-2 w-2 rounded-full bg-[#14F195]" />اتصال نرم‌افزار به رویدادهای پرداخت</div>
        </div>
      </div>
    </section>

    <React.Suspense fallback={null}>
      <AppFeaturesSection />
      <SecuritySection />
    </React.Suspense>
    <div className="solmint-home-final-cta" dir="rtl">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div><span className="solmint-home-kicker">قدم بعدی</span><h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">آماده‌اید جریان پرداخت خود را ساده‌تر مدیریت کنید؟</h2><p className="mt-2 text-sm leading-7 text-slate-400">برای مشاهده امکانات فعال، وارد پنل پذیرندگان شوید.</p></div>
        <a href="/pay" className="solmint-home-primary-cta shrink-0">ورود به Solmint Pay <ArrowLeft className="h-4 w-4" /></a>
      </div>
    </div>
    <React.Suspense fallback={null}>
      <FaqSection />
      <LatestArticlesSection articles={articles} setArticles={setArticles} onGoToBlog={onGoToBlog} onNavigate={onNavigate} />
    </React.Suspense>
  </div>
);
