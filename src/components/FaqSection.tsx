import React from 'react';

const faqs = [
  {
    question: 'Solmint Pay چیست؟',
    answer: 'Solmint Pay درگاه دریافت و مدیریت پرداخت رمزارزی روی شبکه سولاناست. ابزارهایی مانند لینک پرداخت، فاکتور، پنل پذیرندگان و اتصال فنی از طریق API و وب‌هوک در اختیار کسب‌وکار قرار می‌گیرد.',
  },
  {
    question: 'برای شروع استفاده از درگاه از کجا باید اقدام کنم؟',
    answer: 'از مسیر ورود به پنل پذیرندگان وارد Solmint Pay شوید. امکانات در دسترس و مراحل بعدی بر اساس وضعیت حساب و پیکربندی محصول در پنل نمایش داده می‌شود.',
  },
  {
    question: 'چه دارایی‌هایی در Solmint Pay پیکربندی شده‌اند؟',
    answer: 'پیکربندی فعلی محصول شامل SOL، USDC و USDT روی شبکه سولاناست. پیش از پرداخت، دارایی و شبکه درج‌شده در درخواست پرداخت را با کیف پول خود تطبیق دهید.',
  },
  {
    question: 'آیا برای دریافت پرداخت باید برنامه‌نویسی بلد باشم؟',
    answer: 'برای شروع می‌توانید از جریان لینک پرداخت و فاکتور در پنل پذیرندگان استفاده کنید. برای اتصال مستقیم به سایت یا نرم‌افزار کسب‌وکار، مستندات API و وب‌هوک مسیر فنی را توضیح می‌دهد.',
  },
  {
    question: 'آیا ساخت میم‌کوین، توکن و NFT در حال حاضر فعال است؟',
    answer: 'خیر. این ابزارها بخشی از نقشه راه توسعه اکوسیستم سولمینت هستند و در حال حاضر نباید آن‌ها را قابلیت قابل استفاده محصول در نظر گرفت. زمان انتشار پس از آماده‌شدن و آزمایش نسخه واقعی اعلام می‌شود.',
  },
  {
    question: 'آیا کیف پول سولانا از اکوسیستم حذف شده است؟',
    answer: 'خیر. کیف پول سولانا به‌عنوان محصول مکمل و بخشی از اکوسیستم باقی می‌ماند؛ با این تفاوت که تمرکز اصلی وب‌سایت و مسیر معرفی محصول روی Solmint Pay قرار گرفته است.',
  },
];

export const FaqSection: React.FC = () => (
  <section id="faq-section" className="border-b border-white/[0.06] py-16 sm:py-20" dir="rtl" aria-labelledby="faq-section-title">
    <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6">
      <header className="space-y-3 text-center">
        <span className="text-[11px] font-extrabold text-[#14F195]">پاسخ‌های روشن</span>
        <h2 id="faq-section-title" className="text-3xl font-black text-white sm:text-4xl">سوالات متداول درباره Solmint Pay</h2>
        <p className="text-sm leading-7 text-slate-400">اطلاعات اصلی درباره درگاه پرداخت فعلی و جایگاه ابزارهای آینده سولمینت.</p>
      </header>
      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <details key={faq.question} open={index === 0} className="group rounded-2xl border border-white/[0.08] bg-[#101725]/65 p-5 open:border-[#14F195]/20 open:bg-[#101725]/90">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-white marker:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14F195]">
              <span>{faq.question}</span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.09] text-[#14F195] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="mt-4 border-t border-white/[0.07] pt-4 text-xs leading-8 text-slate-400 sm:text-sm">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
