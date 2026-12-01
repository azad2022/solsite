import React from 'react';
import {
  ShieldCheck,
  Key,
  Download,
  Coins,
  Flame,
  Sparkles,
  Layers,
  Smartphone,
  ArrowLeft,
  Lock,
  Cpu,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  ExternalLink,
  Shield,
  Zap,
  Terminal,
  FileCheck
} from 'lucide-react';

interface LandingPageProps {
  onNavigate: (path: string) => void;
}
/* ====================================================================
   1. SOLANA WALLET PAGE (/solana-wallet)
   ==================================================================== */
export const SolanaWalletPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-16 dir-rtl">
      <div className="text-center space-y-6 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#9945FF]/10 border border-[#9945FF]/30 text-[#14F195] text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-[#14F195]" />
          <span>مدل ساختاری غیرامانی (Non-Custodial)</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
          کیف پول غیرامانی و امن سولانا در اپلیکیشن <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#9945FF] via-[#14F195] to-cyan-400">سولمینت</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          اپلیکیشن سولمینت برای سیستم‌عامل اندروید، کلیدهای خصوصی و عبارت‌های بازیابی (Mnemonic Seed) شما را مستقیماً در بستر کلیددار سخت‌افزاری و امن موبایل ذخیره می‌کند. سرورهای وب‌سایت به هیچ‌وجه به دارایی‌ها یا کلیدهای شما دسترسی ندارند.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          
          <button onClick={() => onNavigate('/security')} className="px-6 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 font-bold text-sm transition-all flex items-center gap-2 cursor-pointer">
            <Lock className="w-4 h-4 text-emerald-400" /><span>مطالعه معماری امنیتی</span>
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-white/10 space-y-4 relative overflow-hidden group hover:border-[#14F195]/40 transition-all">
          <div className="w-12 h-12 rounded-2xl bg-[#9945FF]/20 text-[#14F195] flex items-center justify-center border border-[#9945FF]/30"><Key className="w-6 h-6" /></div>
          <h3 className="text-lg font-bold text-white">کنترل کامل کلید خصوصی</h3>
          <p className="text-xs text-slate-300 leading-relaxed">عبارت ۲۴ یا ۱۲ کلمه‌ای بازیابی تنها روی دستگاه کاربر نگهداری می‌شود و کلید خصوصی برای استفاده در وب‌سایت به سرور ارسال نمی‌شود.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-white/10 space-y-4 relative overflow-hidden group hover:border-[#14F195]/40 transition-all">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30"><Zap className="w-6 h-6" /></div>
          <h3 className="text-lg font-bold text-white">امضای تراکنش روی دستگاه</h3>
          <p className="text-xs text-slate-300 leading-relaxed">تراکنش‌ها در محیط اپلیکیشن آماده و با کلید کاربر روی دستگاه امضا می‌شوند؛ سرویس وب‌سایت نقش نگهدارنده دارایی را ندارد.</p>
        </div>
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-white/10 space-y-4 relative overflow-hidden group hover:border-[#14F195]/40 transition-all">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30"><Coins className="w-6 h-6" /></div>
          <h3 className="text-lg font-bold text-white">مدیریت دارایی‌های سولانا</h3>
          <p className="text-xs text-slate-300 leading-relaxed">ارسال، دریافت و مدیریت SOL و توکن‌های استاندارد سولانا در یک کیف پول غیرامانی انجام می‌شود.</p>
        </div>
      </div>
      <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-[#0a0a16] to-[#120c24] border border-[#9945FF]/30 space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2"><Smartphone className="w-6 h-6 text-[#14F195]" /><span>چرا عملیات حساس روی اپلیکیشن انجام می‌شود؟</span></h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">برای کاهش ریسک‌های فیشینگ و قرار نگرفتن کلید خصوصی در محیط مرورگر، عملیات حساس کیف پول و امضای تراکنش در اپلیکیشن انجام می‌شود.</p>
      </div>
    </div>
  );
};
/* ====================================================================
   2–4. TOKEN, MEME COIN AND NFT ARE ROADMAP ITEMS
   ==================================================================== */
const PlannedFeaturePage: React.FC<LandingPageProps & { title: string; description: string; detail: string }> = ({ onNavigate, title, description, detail }) => (
  <section className="mx-auto max-w-5xl space-y-8 px-4 py-14 sm:px-6 sm:py-20" dir="rtl" aria-labelledby="planned-feature-title">
    <header className="mx-auto max-w-3xl space-y-5 text-center">
      <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/[0.06] px-4 py-2 text-xs font-extrabold text-violet-200">
        <Sparkles className="h-4 w-4" aria-hidden="true" /> در نقشه راه توسعه
      </span>
      <h1 id="planned-feature-title" className="text-3xl font-black leading-[1.5] text-white sm:text-5xl">{title}</h1>
      <p className="text-sm leading-8 text-slate-300 sm:text-base">{description}</p>
    </header>

    <div className="rounded-3xl border border-white/[0.08] bg-[#101725]/75 p-6 sm:p-8">
      <h2 className="text-xl font-black text-white">وضعیت فعلی این قابلیت</h2>
      <p className="mt-4 text-sm leading-8 text-slate-400">{detail}</p>
      <p className="mt-4 text-sm leading-8 text-slate-400">تمرکز فعلی وب‌سایت و محصول عملیاتی سولمینت روی درگاه پرداخت Solmint Pay است. این صفحه برای شفاف‌سازی مسیر آینده حفظ شده؛ اما تا زمان انتشار نسخه قابل استفاده، نباید آن را ابزار فعال تلقی کرد.</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a href="/solmint-pay" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#14F195] px-5 py-3 text-sm font-black text-[#04130d]">معرفی درگاه Solmint Pay <ArrowLeft className="h-4 w-4" aria-hidden="true" /></a>
        <a href="/tools/solana-token-tools" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.035] px-5 py-3 text-sm font-bold text-slate-200">مشاهده ابزارهای بررسی توکن</a>
      </div>
    </div>
  </section>
);

export const SolanaTokenPage: React.FC<LandingPageProps> = ({ onNavigate }) => (
  <PlannedFeaturePage
    onNavigate={onNavigate}
    title="استودیو ساخت توکن سولانا در نقشه راه سولمینت"
    description="ابزار ساخت و مدیریت توکن SPL یکی از مسیرهای توسعه آینده اکوسیستم سولمینت است. این قابلیت هنوز به‌عنوان ابزار قابل استفاده در وب‌سایت منتشر نشده است."
    detail="در طراحی آینده، بررسی اطلاعات توکن، تعریف عرضه و اعشار، مدیریت Authorityها و ثبت Metadata باید در یک جریان شفاف و قابل بررسی قرار بگیرند. جزئیات فنی و دامنه قابلیت‌ها پس از آماده‌شدن نسخه واقعی اعلام می‌شود."
  />
);

export const MemeCoinPage: React.FC<LandingPageProps> = ({ onNavigate }) => (
  <PlannedFeaturePage
    onNavigate={onNavigate}
    title="ابزار ساخت میم‌کوین سولانا در نقشه راه سولمینت"
    description="استودیو ساخت میم‌کوین بخشی از چشم‌انداز آینده سولمینت است؛ اما در حال حاضر ابزار ساخت میم‌کوین در این وب‌سایت منتشر نشده است."
    detail="مسیر توسعه می‌تواند شامل تعریف مشخصات توکن، عرضه، Metadata و مدیریت آگاهانه Authorityها باشد. تا زمان ارائه نسخه واقعی، هیچ فرم ساخت یا وعده اجرای تراکنش در این صفحه ارائه نمی‌شود."
  />
);

export const NftPage: React.FC<LandingPageProps> = ({ onNavigate }) => (
  <PlannedFeaturePage
    onNavigate={onNavigate}
    title="استودیو ساخت NFT سولانا در نقشه راه سولمینت"
    description="ساخت و مدیریت NFT در نقشه راه اکوسیستم سولمینت قرار دارد؛ این قابلیت هنوز به‌عنوان ابزار عملیاتی وب‌سایت منتشر نشده است."
    detail="هدف آینده، فراهم‌کردن مسیر روشن برای اطلاعات اثر، Metadata و تعامل با استانداردهای رایج NFT در سولاناست. جزئیات پیاده‌سازی و زمان عرضه پس از تکمیل و آزمایش محصول اعلام خواهد شد."
  />
);
/* ====================================================================
   5. SECURITY PAGE (/security)
   ==================================================================== */
export const SecurityPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const securityFaqs = [
    ['آیا سولمینت به کلید خصوصی یا عبارت بازیابی دسترسی دارد؟', 'مدل محصول سولمینت غیرامانی است: وب‌سایت برای نگهداری دارایی یا دریافت Seed Phrase طراحی نشده است. کاربر کنترل کلیدهای کیف پول را در اختیار دارد و نباید عبارت بازیابی را در وب‌سایت، چت یا برای شخص دیگری ارسال کند.'],
    ['اگر سرور وب‌سایت سولمینت دچار مشکل یا هک شود، آیا دارایی من قابل برداشت است؟', 'در مدل غیرامانی، صرف دسترسی به وب‌سایت نباید به معنی دسترسی به کلید امضای کیف پول کاربر باشد. با این حال امنیت کامل مطلق وجود ندارد و امنیت دستگاه، عبارت بازیابی و رفتار کاربر همچنان اهمیت اساسی دارد.'],
    ['تراکنش در سولمینت چگونه امضا می‌شود؟', 'تراکنش برای امضا در محیط اپلیکیشن آماده می‌شود و امضای آن با کلید کیف پول در سمت کاربر انجام می‌گیرد. سپس تراکنش امضاشده برای ارسال به شبکه استفاده می‌شود؛ این با نگهداری کلید در یک سرویس Custodial تفاوت دارد.'],
    ['آیا سولمینت می‌تواند امنیت ۱۰۰ درصدی را تضمین کند؟', 'خیر. هیچ کیف پول نرم‌افزاری یا سرویس آنلاین نمی‌تواند چنین تضمینی بدهد. مدل امنیتی سولمینت باید در کنار امنیت سیستم‌عامل، قفل دستگاه، نسخه اپلیکیشن، منبع دریافت برنامه و نحوه نگهداری Seed Phrase ارزیابی شود.']
  ];

  return (
    <main className="max-w-5xl mx-auto px-4 py-12 space-y-14 dir-rtl">
      <header className="text-center space-y-5 max-w-3xl mx-auto">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30" aria-hidden="true"><ShieldCheck className="w-8 h-8" /></div>
        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">امنیت کیف پول سولانا و معماری غیرامانی سولمینت</h1>
        <p className="text-sm sm:text-base text-slate-300 leading-8">در این صفحه، مدل امنیتی سولمینت، نحوه کنترل کلید خصوصی، امضای تراکنش، ریسک‌های مهم و مسئولیت‌های کاربر را بدون ادعای امنیت مطلق توضیح می‌دهیم.</p>
        <div className="flex flex-wrap justify-center gap-3 text-xs font-bold"><span className="px-3 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">Non-Custodial</span><span className="px-3 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">Client-Side Signing</span><span className="px-3 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300">Solana Wallet Security</span></div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5" aria-label="اصول امنیتی اصلی">
        <article className="p-6 rounded-3xl bg-slate-900/90 border border-emerald-500/20 space-y-3"><h2 className="text-lg font-bold text-emerald-300">کنترل کلید در اختیار کاربر</h2><p className="text-sm text-slate-300 leading-7">سولمینت به‌عنوان یک کیف پول غیرامانی، قصد نگهداری کلید خصوصی کاربر روی سرور را ندارد. Seed Phrase و Private Key را نباید در سایت یا سرویس‌های ناشناس وارد کرد.</p></article>
        <article className="p-6 rounded-3xl bg-slate-900/90 border border-cyan-500/20 space-y-3"><h2 className="text-lg font-bold text-cyan-300">امضای تراکنش در سمت کاربر</h2><p className="text-sm text-slate-300 leading-7">عملیات حساس امضای تراکنش در محیط کاربر انجام می‌شود. این معماری با کیف پول‌های امانی که کلید را نزد سرویس نگهداری می‌کنند تفاوت بنیادی دارد.</p></article>
        <article className="p-6 rounded-3xl bg-slate-900/90 border border-violet-500/20 space-y-3"><h2 className="text-lg font-bold text-violet-300">شفافیت درباره محدودیت‌ها</h2><p className="text-sm text-slate-300 leading-7">امنیت فقط به نرم‌افزار وابسته نیست؛ فیشینگ، بدافزار، دستگاه آلوده و از دست رفتن عبارت بازیابی می‌توانند امنیت دارایی را تهدید کنند.</p></article>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-black text-white">امنیت کیف پول غیرامانی سولانا یعنی چه؟</h2>
        <p className="text-sm sm:text-base text-slate-300 leading-8">در کیف پول غیرامانی، کاربر کنترل کلید امضای دارایی را حفظ می‌کند. بنابراین شرکت سازنده نباید بتواند صرفاً با ورود به پنل سرور، تراکنش دلخواهی را از طرف کاربر امضا کند. این مدل، وابستگی به یک واسطه برای نگهداری دارایی را کاهش می‌دهد، اما مسئولیت کاربر را نیز افزایش می‌دهد.</p>
        <p className="text-sm sm:text-base text-slate-300 leading-8">برای کاربر سولانا، امنیت کیف پول فقط به موجودی SOL محدود نیست؛ توکن‌های SPL، حساب‌های Associated Token Account، NFTها و مجوزهای مختلف شبکه نیز باید در نظر گرفته شوند.</p>
      </section>

      <section className="p-7 sm:p-8 rounded-3xl bg-slate-900/70 border border-white/10 space-y-6">
        <h2 className="text-2xl font-black text-white">جریان امنیتی تراکنش در سولمینت</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
          {[
            ['۱', 'آماده‌سازی', 'جزئیات تراکنش توسط اپلیکیشن آماده می‌شود.'],
            ['۲', 'بررسی کاربر', 'کاربر باید مقصد، مقدار و نوع عملیات را بررسی کند.'],
            ['۳', 'امضا', 'تراکنش با کلید کیف پول در سمت کاربر امضا می‌شود.'],
            ['۴', 'ارسال به شبکه', 'تراکنش امضاشده برای پردازش به شبکه سولانا ارسال می‌شود.']
          ].map(([n, title, desc]) => <div key={n} className="p-5 rounded-2xl bg-slate-950 border border-white/10 space-y-2"><span className="inline-flex w-8 h-8 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-300 font-black">{n}</span><h3 className="font-bold text-white">{title}</h3><p className="text-xs text-slate-400 leading-6">{desc}</p></div>)}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl sm:text-3xl font-black text-white">چه چیزهایی هرگز نباید به کسی بدهیم؟</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4"><div className="p-5 rounded-2xl bg-red-500/5 border border-red-500/15"><h3 className="font-bold text-red-300">Seed Phrase</h3><p className="text-sm text-slate-300 leading-7 mt-2">عبارت بازیابی کلید اصلی دسترسی به کیف پول است. آن را در فرم‌های وب، پیام‌رسان‌ها، پشتیبانی، ربات‌ها یا تصاویر عمومی قرار ندهید.</p></div><div className="p-5 rounded-2xl bg-red-500/5 border border-red-500/15"><h3 className="font-bold text-red-300">Private Key</h3><p className="text-sm text-slate-300 leading-7 mt-2">کلید خصوصی را با هیچ سرویس یا شخصی به اشتراک نگذارید. آدرس عمومی برای دریافت دارایی کافی است و با کلید خصوصی تفاوت دارد.</p></div></div>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-black text-white">محدودیت‌ها و ریسک‌های واقعی</h2>
        <div className="space-y-3 text-sm text-slate-300 leading-8"><p>• غیرامانی بودن به معنی مصونیت در برابر فیشینگ، بدافزار یا برنامه جعلی نیست.</p><p>• اگر Seed Phrase از بین برود و نسخه پشتیبان امنی وجود نداشته باشد، دسترسی به کیف پول ممکن است برای همیشه از بین برود.</p><p>• اگر دستگاه آلوده یا در اختیار مهاجم قرار گیرد، امنیت عملیاتی کیف پول نیز می‌تواند تحت تأثیر قرار بگیرد.</p><p>• کاربر باید اپلیکیشن را فقط از منبع رسمی دریافت کند و نسخه جعلی را نصب نکند.</p></div>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-black text-white">امنیت SolMint در کنار استفاده روزمره</h2>
        <p className="text-sm sm:text-base text-slate-300 leading-8">امنیت یک فرایند است، نه یک برچسب. کاربر باید دستگاه را به‌روز نگه دارد، قفل صفحه مناسبی داشته باشد، عبارت بازیابی را آفلاین و در محل امن نگهداری کند و هنگام ارسال تراکنش، مقصد و جزئیات عملیات را دوباره بررسی کند.</p>
        <div className="flex flex-wrap gap-3"><button onClick={() => onNavigate('/solana-wallet')} className="px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-sm font-bold text-white hover:bg-white/10">مشاهده صفحه کیف پول سولانا</button><button onClick={() => onNavigate('/app-guide')} className="px-5 py-3 rounded-xl bg-violet-500/10 border border-violet-500/20 text-sm font-bold text-violet-300 hover:bg-violet-500/15">راهنمای کامل اپلیکیشن</button></div>
      </section>

      <section className="space-y-5">
        <h2 className="text-2xl sm:text-3xl font-black text-white">سوالات متداول درباره امنیت سولمینت</h2>
        <div className="space-y-3">{securityFaqs.map(([q, a]) => <article key={q} className="p-5 rounded-2xl bg-slate-900 border border-white/10"><h3 className="text-base font-bold text-white">{q}</h3><p className="text-sm text-slate-300 leading-7 mt-3">{a}</p></article>)}</div>
      </section>

      <footer className="p-6 rounded-3xl bg-amber-500/5 border border-amber-500/15"><p className="text-xs sm:text-sm text-slate-400 leading-7">این صفحه توصیه سرمایه‌گذاری یا تضمین امنیت مالی نیست. قبل از امضای تراکنش، مقصد و جزئیات عملیات را بررسی کنید و عبارت بازیابی را هرگز با شخص یا سرویس دیگری به اشتراک نگذارید.</p></footer>
    </main>
  );
};
/* The Android download route is retired; the Pages endpoint returns HTTP 410. */
export const OfficialDownloadPage: React.FC<LandingPageProps> = () => null;

export const FaqPage: React.FC<LandingPageProps> = () => {
  const faqs = [
    ['Solmint Pay چیست؟', 'Solmint Pay درگاه دریافت و مدیریت پرداخت رمزارزی روی شبکه سولانا برای کسب‌وکارهاست؛ همراه با ابزارهایی مانند لینک پرداخت، فاکتور، پنل پذیرندگان و اتصال فنی.'],
    ['از کجا استفاده از درگاه را شروع کنم؟', 'از مسیر ورود به پنل پذیرندگان وارد /pay شوید. امکانات در دسترس و مراحل بعدی بر اساس وضعیت حساب و پیکربندی محصول در پنل نمایش داده می‌شود.'],
    ['چه دارایی‌هایی در Solmint Pay پیکربندی شده‌اند؟', 'پیکربندی فعلی محصول شامل SOL، USDC و USDT روی شبکه سولاناست. پیش از پرداخت، دارایی و شبکه نمایش‌داده‌شده در درخواست پرداخت را با کیف پول خود تطبیق دهید.'],
    ['آیا برای اتصال به وب‌سایت خود API وجود دارد؟', 'برای جزئیات اتصال فنی، مستندات API و رویدادهای وب‌هوک را در /api-docs/ مطالعه کنید. امکانات قابل استفاده به وضعیت حساب و نسخه فعال محصول بستگی دارد.'],
    ['آیا ساخت میم‌کوین، توکن و NFT در حال حاضر فعال است؟', 'خیر. استودیو ساخت توکن، میم‌کوین و NFT بخشی از نقشه راه سولمینت است و هنوز به‌عنوان ابزار قابل استفاده منتشر نشده است.'],
    ['آیا کیف پول سولانا حذف شده است؟', 'خیر. کیف پول سولانا به‌عنوان محصول مکمل اکوسیستم باقی می‌ماند؛ تمرکز اصلی وب‌سایت و معرفی محصول روی Solmint Pay قرار گرفته است.'],
  ];

  return (
    <section className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6 sm:py-20" dir="rtl" aria-labelledby="faq-page-title">
      <header className="space-y-4 text-center">
        <span className="text-xs font-extrabold text-[#14F195]">راهنمای Solmint Pay</span>
        <h1 id="faq-page-title" className="text-3xl font-black text-white sm:text-5xl">سوالات متداول درباره درگاه پرداخت سولمینت</h1>
        <p className="text-sm leading-8 text-slate-400">اطلاعات مربوط به محصول فعال، مسیر ورود پذیرندگان و قابلیت‌هایی که هنوز در نقشه راه توسعه قرار دارند.</p>
      </header>
      <div className="space-y-3">
        {faqs.map(([question, answer]) => (
          <details key={question} className="group rounded-2xl border border-white/[0.08] bg-[#101725]/65 p-5 open:border-[#14F195]/20">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-white marker:hidden">
              <span>{question}</span><ChevronDown className="h-4 w-4 shrink-0 text-[#14F195] transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="mt-4 border-t border-white/[0.07] pt-4 text-sm leading-8 text-slate-400">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

