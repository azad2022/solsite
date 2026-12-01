import React from 'react';
import { CheckCircle2, ClipboardList, Network, RadioTower } from 'lucide-react';

const trustPoints = [
  { icon: ClipboardList, title: 'جزئیات پرداخت', description: 'پیش از ارسال تراکنش، مبلغ، دارایی و اطلاعات درخواست پرداخت را با دقت بررسی کنید.' },
  { icon: Network, title: 'شبکه مشخص', description: 'Solmint Pay برای پرداخت‌های پیکربندی‌شده روی شبکه سولانا طراحی شده است؛ شبکه و دارایی باید با درخواست پرداخت یکسان باشند.' },
  { icon: CheckCircle2, title: 'پیگیری وضعیت', description: 'پس از پرداخت، وضعیت درخواست را از پنل پذیرندگان دنبال کنید و در صورت نیاز شناسه تراکنش را بررسی کنید.' },
  { icon: RadioTower, title: 'اتصال فنی', description: 'برای هماهنگ‌کردن پرداخت با سامانه کسب‌وکار، مستندات API و رویدادهای وب‌هوک را مبنا قرار دهید.' },
];

export const SecuritySection: React.FC = () => (
  <section id="security-section" className="border-b border-white/[0.06] py-16 sm:py-20" aria-labelledby="security-section-title" dir="rtl">
    <div className="mx-auto max-w-7xl space-y-9 px-4 sm:px-6 lg:px-8">
      <header className="max-w-3xl space-y-4">
        <span className="text-[11px] font-extrabold text-[#14F195]">شفافیت در جریان پرداخت</span>
        <h2 id="security-section-title" className="text-3xl font-black leading-[1.45] text-white sm:text-4xl">قبل از پرداخت چه چیزهایی را باید بدانید؟</h2>
        <p className="text-sm leading-8 text-slate-400 sm:text-base">در پرداخت رمزارزی، بررسی دارایی، شبکه و جزئیات درخواست اهمیت دارد. ما به‌جای وعده امنیت مطلق، اطلاعاتی را برجسته می‌کنیم که پذیرنده و پرداخت‌کننده باید پیش از اقدام کنترل کنند.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {trustPoints.map(({ icon: Icon, title, description }) => (
          <article key={title} className="solmint-home-feature-card rounded-2xl border border-white/[0.08] bg-[#101725]/65 p-5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#14F195]/15 bg-[#14F195]/[0.06] text-[#14F195]"><Icon className="h-5 w-5" aria-hidden="true" /></span>
            <h3 className="mt-4 text-base font-black text-white">{title}</h3>
            <p className="mt-2 text-xs leading-7 text-slate-400">{description}</p>
          </article>
        ))}
      </div>
      <p className="rounded-xl border border-amber-400/15 bg-amber-400/[0.035] px-4 py-3 text-xs leading-7 text-slate-500">تراکنش‌های ثبت‌شده روی بلاک‌چین معمولاً برگشت‌پذیر نیستند. آدرس مقصد، دارایی و شبکه را پیش از تأیید نهایی کنترل کنید.</p>
    </div>
  </section>
);
