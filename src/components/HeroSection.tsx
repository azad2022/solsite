import React from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowUpLeft,
  CheckCircle2,
  CreditCard,
  FileText,
  Link2,
  Sparkles,
  Webhook,
} from 'lucide-react';

interface HeroSectionProps {
  onExploreFeatures: () => void;
}

const paymentSteps = [
  { icon: Link2, number: '۰۱', title: 'ساخت درخواست', detail: 'لینک پرداخت یا فاکتور' },
  { icon: CreditCard, number: '۰۲', title: 'ارائه به مشتری', detail: 'نمایش مبلغ و دارایی' },
  { icon: Activity, number: '۰۳', title: 'پیگیری وضعیت', detail: 'پنل پذیرندگان و ابزار فنی' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreFeatures }) => (
  <section className="solmint-hero relative isolate overflow-hidden border-b border-white/[0.06] py-12 sm:py-16 lg:py-20" aria-labelledby="hero-title" dir="rtl">
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="solmint-hero-grid absolute inset-0" />
      <div className="solmint-hero-orb solmint-hero-orb--green absolute -right-32 top-[-7rem] h-[26rem] w-[26rem] rounded-full" />
      <div className="solmint-hero-orb solmint-hero-orb--purple absolute -bottom-48 left-[-6rem] h-[30rem] w-[30rem] rounded-full" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#08080f] to-transparent" />
    </div>

    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid items-center gap-11 lg:grid-cols-[1.02fr_.98fr] lg:gap-14">
        <div className="solmint-hero-copy space-y-6 text-right">
          <div className="solmint-hero-reveal inline-flex items-center gap-2 rounded-full border border-[#14F195]/20 bg-[#14F195]/[0.07] px-3.5 py-2 text-[11px] font-extrabold text-[#b8f9dc] sm:text-xs">
            <span className="solmint-ticker-live-dot h-2 w-2 rounded-full bg-[#14F195]" aria-hidden="true" />
            اکوسیستم سولمینت · محصول فعال: Solmint Pay
            <Sparkles className="h-3.5 w-3.5 text-[#14F195]" aria-hidden="true" />
          </div>

          <div className="solmint-hero-reveal solmint-hero-reveal--second space-y-5">
            <h1 id="hero-title" className="max-w-2xl text-[2.15rem] font-black leading-[1.42] tracking-tight text-white sm:text-5xl sm:leading-[1.35] lg:text-[3.55rem]">
              سولمینت؛ مسیر روشن
              <span className="solmint-hero-heading-accent block">پرداخت رمزارزی روی سولانا</span>
            </h1>
            <p className="max-w-2xl text-sm leading-8 text-slate-300 sm:text-base sm:leading-9">
              سولمینت اکوسیستمی از ابزارهای سولاناست که در حال حاضر با تمرکز بر درگاه پرداخت ارز دیجیتال <span className="font-bold text-white">Solmint Pay</span>، مسیر دریافت وجه را از طریق لینک پرداخت، فاکتور و اتصال فنی API و وب‌هوک در اختیار کسب‌وکارها می‌گذارد.
            </p>
          </div>

          <div className="solmint-hero-reveal solmint-hero-reveal--third flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
            <a href="/pay" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#14F195] px-6 py-3.5 text-sm font-black text-[#04130d] shadow-[0_12px_36px_rgba(20,241,149,.17)] transition duration-300 hover:-translate-y-1 hover:bg-[#69f8bc] hover:shadow-[0_18px_42px_rgba(20,241,149,.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080f]">
              ورود به پنل پذیرندگان <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            </a>
            <a href="/solmint-pay" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.045] px-6 py-3.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:border-[#14F195]/35 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195]">
              آشنایی با Solmint Pay <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="solmint-hero-reveal solmint-hero-reveal--third flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/[0.08] pt-5">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-slate-400">
              <span>دارایی‌های پیکربندی‌شده:</span>
              {['SOL', 'USDC', 'USDT'].map(symbol => (
                <span key={symbol} className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.035] px-2.5 py-1.5 font-mono text-[10px] font-extrabold text-slate-200" dir="ltr">
                  <CheckCircle2 className="h-3 w-3 text-[#14F195]" aria-hidden="true" />{symbol}
                </span>
              ))}
            </div>
            <a href="/api-docs/" className="inline-flex min-h-9 items-center gap-1.5 text-[11px] font-bold text-slate-400 underline decoration-white/20 underline-offset-4 transition hover:text-[#14F195] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195]">
              مستندات API <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <button type="button" onClick={onExploreFeatures} className="solmint-hero-reveal solmint-hero-reveal--fourth inline-flex min-h-10 items-center gap-2 text-xs font-bold text-slate-400 transition hover:text-[#14F195] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195]">
            مرور ابزارها و نقشه راه اکوسیستم <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="solmint-hero-reveal solmint-hero-reveal--visual relative mx-auto w-full max-w-[610px] lg:me-0">
          <div className="solmint-hero-visual-glow pointer-events-none absolute -inset-6 rounded-[2.5rem]" aria-hidden="true" />
          <div className="solmint-hero-panel relative overflow-hidden rounded-[1.8rem] border border-white/[0.12] bg-[#0b1220]/95 p-4 shadow-[0_32px_100px_rgba(0,0,0,.48)] sm:rounded-[2rem] sm:p-6">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-[#14F195]/70 to-transparent" aria-hidden="true" />
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#14F195]/20 bg-[#14F195]/[0.09] text-[#14F195]">
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-black text-white">Solmint Pay</p>
                  <p className="mt-1 text-[10px] text-slate-400">نمای شماتیک جریان پرداخت</p>
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-violet-300/20 bg-violet-300/[0.07] px-2.5 py-1.5 text-[9px] font-extrabold text-violet-200 sm:text-[10px]">نمونه رابط کاربری</span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-[1.1fr_.9fr]">
              <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#131e30] to-[#0d1523] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold text-slate-400">درخواست پرداخت نمونه</span>
                  <span className="rounded-full border border-amber-300/20 bg-amber-300/[0.08] px-2 py-1 text-[9px] font-bold text-amber-200">در انتظار پرداخت</span>
                </div>
                <div className="mt-7 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] text-slate-500">مبلغ نمونه</p>
                    <div className="mt-1 flex items-baseline gap-2" dir="ltr">
                      <span className="font-mono text-3xl font-black tracking-tight text-white sm:text-4xl">125.00</span>
                      <span className="font-mono text-xs font-bold text-[#14F195]">USDC</span>
                    </div>
                  </div>
                  <span className="mb-1 flex h-10 w-10 items-center justify-center rounded-xl border border-[#14F195]/15 bg-[#14F195]/[0.08] text-[#14F195]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-black/20 px-3 py-2.5">
                  <span className="text-[10px] text-slate-400">شبکه پرداخت</span>
                  <span className="inline-flex items-center gap-2 text-[10px] font-bold text-white"><span className="h-2 w-2 rounded-full bg-[#14F195]" aria-hidden="true" />Solana</span>
                </div>
                <div className="solmint-hero-progress mt-4 h-1.5 overflow-hidden rounded-full bg-white/[0.07]" aria-hidden="true"><span className="block h-full w-[68%] rounded-full bg-gradient-to-l from-[#14F195] via-[#14F195] to-[#9945FF]" /></div>
                <p className="mt-2 text-[9px] leading-5 text-slate-500">این داده‌ها صرفاً نمونه نمایشی هستند و به تراکنش واقعی تعلق ندارند.</p>
              </div>

              <div className="grid gap-3 sm:grid-rows-2">
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-400">ابزارهای دریافت</span>
                    <Link2 className="h-4 w-4 text-[#14F195]" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-sm font-black text-white">لینک پرداخت</p>
                  <p className="mt-1 text-[10px] leading-5 text-slate-400">ساخت و اشتراک درخواست پرداخت</p>
                </div>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-400">اتصال توسعه‌دهنده</span>
                    <Webhook className="h-4 w-4 text-violet-200" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-sm font-black text-white">API و وب‌هوک</p>
                  <p className="mt-1 text-[10px] leading-5 text-slate-400">اتصال جریان پرداخت به سامانه</p>
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#0a101b] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-black text-white">مسیر درخواست پرداخت</p>
                  <p className="mt-1 text-[9px] text-slate-500">از ایجاد تا بررسی وضعیت</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[9px] font-bold text-[#8deac0]"><span className="h-1.5 w-1.5 rounded-full bg-[#14F195]" aria-hidden="true" />جریان نمونه</span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
                {paymentSteps.map(({ icon: Icon, number, title, detail }) => (
                  <div key={number} className="relative min-w-0 rounded-xl border border-white/[0.07] bg-white/[0.025] px-2 py-3 text-center sm:px-3">
                    <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg border border-[#14F195]/15 bg-[#14F195]/[0.07] text-[#14F195]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <p className="mt-2 text-[10px] font-black text-white sm:text-xs">{title}</p>
                    <p className="mt-1 hidden text-[9px] leading-4 text-slate-500 sm:block">{detail}</p>
                    <span className="absolute -top-2 right-2 rounded bg-[#0b1220] px-1 text-[8px] font-mono text-slate-500">{number}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="solmint-hero-float pointer-events-none absolute -left-3 top-12 hidden items-center gap-2 rounded-2xl border border-white/[0.12] bg-[#10192a]/95 px-3 py-2.5 shadow-2xl sm:flex lg:-left-7">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-300/10 text-violet-200"><Webhook className="h-4 w-4" aria-hidden="true" /></span>
            <span><span className="block text-[10px] font-black text-white">API / Webhooks</span><span className="mt-0.5 block text-[9px] text-slate-400">اتصال نرم‌افزاری</span></span>
          </div>
          <div className="solmint-hero-float solmint-hero-float--delay pointer-events-none absolute -bottom-4 right-3 hidden items-center gap-2 rounded-2xl border border-[#14F195]/20 bg-[#0d1b19]/95 px-3 py-2.5 shadow-2xl sm:flex lg:right-[-1.2rem]">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14F195]/10 text-[#14F195]"><CheckCircle2 className="h-4 w-4" aria-hidden="true" /></span>
            <span><span className="block text-[10px] font-black text-white">Solana Network</span><span className="mt-0.5 block text-[9px] text-slate-400">SOL · USDC · USDT</span></span>
          </div>
        </div>
      </div>
    </div>

    <div className="mx-auto mt-12 grid max-w-7xl gap-3 px-4 sm:mt-16 sm:grid-cols-3 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-4 py-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#14F195]/[0.08] text-[#14F195]"><Link2 className="h-5 w-5" aria-hidden="true" /></span>
        <span><span className="block text-xs font-black text-white">لینک پرداخت</span><span className="mt-1 block text-[10px] text-slate-400">ساخت و اشتراک درخواست پرداخت</span></span>
      </div>
      <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-4 py-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-300/[0.08] text-cyan-200"><FileText className="h-5 w-5" aria-hidden="true" /></span>
        <span><span className="block text-xs font-black text-white">فاکتور</span><span className="mt-1 block text-[10px] text-slate-400">تعریف مبلغ و دارایی مورد انتظار</span></span>
      </div>
      <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-4 py-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-300/[0.08] text-violet-200"><Webhook className="h-5 w-5" aria-hidden="true" /></span>
        <span><span className="block text-xs font-black text-white">API و وب‌هوک</span><span className="mt-1 block text-[10px] text-slate-400">اتصال جریان پرداخت به سامانه شما</span></span>
      </div>
    </div>
  </section>
);
