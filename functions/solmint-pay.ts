type PageContext = { next: () => Promise<Response> };

const TITLE = 'درگاه پرداخت رمزارزی Solmint Pay برای کسب‌وکارها | سولمینت';
const DESCRIPTION = 'درگاه پرداخت رمزارزی Solmint Pay برای کسب‌وکارها؛ ساخت لینک پرداخت و فاکتور، پیگیری تراکنش‌ها و اتصال نرم‌افزاری از طریق API و وب‌هوک روی شبکه سولانا.';
const CANONICAL = 'https://solmint.ir/solmint-pay';
const SEO_SCHEMA = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebPage', '@id': CANONICAL + '#webpage', url: CANONICAL, name: TITLE, description: DESCRIPTION, inLanguage: 'fa-IR', isPartOf: { '@id': 'https://solmint.ir/#website' }, mainEntity: { '@id': CANONICAL + '#service' } },
    { '@type': 'Service', '@id': CANONICAL + '#service', name: 'Solmint Pay', alternateName: 'درگاه پرداخت سولمینت', url: CANONICAL, serviceType: 'Cryptocurrency payment gateway', description: DESCRIPTION, provider: { '@id': 'https://solmint.ir/#organization' } }
  ]
});

const SEO_CONTENT = '<main id="seo-static-content" dir="rtl" lang="fa">' +
  '<article><nav aria-label="مسیر صفحه"><a href="/">سولمینت</a> / <span>درگاه پرداخت Solmint Pay</span></nav>' +
  '<header><p>درگاه پرداخت رمزارزی برای کسب‌وکارها</p><h1>درگاه پرداخت ارز دیجیتال Solmint Pay</h1>' +
  '<p>Solmint Pay درگاه دریافت و مدیریت پرداخت رمزارزی روی شبکه سولانا برای کسب‌وکارهاست. این محصول مسیر ساخت درخواست پرداخت، ارائه جزئیات به مشتری و پیگیری نتیجه را در کنار ابزارهای پنل پذیرندگان و اتصال فنی قرار می‌دهد.</p></header>' +
  '<section><h2>قابلیت‌های اصلی درگاه پرداخت سولمینت</h2><p>پذیرنده می‌تواند متناسب با امکانات فعال حساب خود از لینک پرداخت و فاکتور استفاده کند و درخواست پرداخت را در اختیار مشتری قرار دهد. هدف این جریان، منظم‌کردن دریافت اطلاعات پرداخت و مشاهده وضعیت آن است.</p><ul>' +
  '<li>ایجاد و اشتراک‌گذاری لینک پرداخت برای مشتریان</li><li>تعریف و مدیریت فاکتورها و پیگیری وضعیت درخواست‌ها</li>' +
  '<li>استفاده از صفحه پرداخت میزبانی‌شده در جریان پرداخت</li><li>مشاهده رویدادهای پرداخت و وضعیت تحویل وب‌هوک</li>' +
  '<li>بررسی مستندات فنی و اتصال نرم‌افزاری از طریق API</li><li>پیکربندی فعلی پرداخت با SOL، USDC و USDT روی شبکه سولانا</li>' +
  '</ul></section>' +
  '<section><h2>فرآیند شروع و پیگیری پرداخت</h2><ol>' +
  '<li>از مسیر <a href="/pay">ورود به پنل پذیرندگان</a> وارد حساب خود شوید و امکانات فعال آن را بررسی کنید.</li>' +
  '<li>در صورت فعال بودن قابلیت، لینک پرداخت یا فاکتور را با مبلغ و دارایی موردنظر ایجاد کنید.</li>' +
  '<li>جزئیات درخواست را برای مشتری ارسال کنید و وضعیت پرداخت را از پنل دنبال کنید.</li>' +
  '<li>برای اتصال به سامانه‌های دیگر، <a href="/api-docs/">مستندات API</a> و رویدادهای وب‌هوک را مطالعه کنید.</li>' +
  '</ol></section>' +
  '<section><h2>پرداخت رمزارزی روی شبکه سولانا</h2>' +
  '<p>دارایی‌های پرداختی پیکربندی‌شده برای محصول شامل SOL، USDC و USDT روی شبکه سولانا هستند. پذیرنده و پرداخت‌کننده باید دارایی، شبکه و آدرس مقصد درج‌شده در درخواست پرداخت را پیش از تأیید بررسی کنند. تراکنش‌های ثبت‌شده روی بلاک‌چین معمولاً برگشت‌پذیر نیستند؛ بنابراین کنترل جزئیات پرداخت پیش از ارسال اهمیت دارد.</p></section>' +
  '<section><h2>Solmint Pay برای پذیرندگان و تیم‌های فنی</h2>' +
  '<p>پنل پذیرندگان نقطه شروع مدیریت پرداخت است. برای استفاده برنامه‌نویسی‌شده، مستندات API و وب‌هوک مسیرهای اتصال و دریافت رویدادها را توضیح می‌دهند. جزئیات عملیاتی، دسترسی‌ها و امکانات قابل استفاده ممکن است بر اساس وضعیت حساب و پیکربندی محصول متفاوت باشد.</p>' +
  '<p><a href="/pay">ورود به پنل Solmint Pay</a> · <a href="/api-docs/">مستندات فنی API</a> · <a href="/blog">آموزش‌ها و مقالات سولمینت</a></p></section>' +
  '<p>وضعیت فعال‌بودن هر قابلیت و جزئیات عملیاتی را در پنل و مستندات رسمی بررسی کنید. این صفحه وعده‌ای درباره مجوزهای حقوقی، پشتیبانی جغرافیایی، کارمزد یا تضمین تسویه ارائه نمی‌کند.</p></article></main>';

function inject(html: string): string {
  let output = html
    .replace(/<title>[\s\S]*?<\/title>/i, '<title>' + TITLE + '</title>')
    .replace(/<meta\s+name=["']description["'][^>]*>/i, '<meta name="description" content="' + DESCRIPTION + '">')
    .replace(/<meta\s+name=["']robots["'][^>]*>/i, '<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">')
    .replace(/<meta\s+property=["']og:url["'][^>]*>/i, '<meta property="og:url" content="' + CANONICAL + '">')
    .replace(/<meta\s+property=["']og:title["'][^>]*>/i, '<meta property="og:title" content="' + TITLE + '">')
    .replace(/<meta\s+property=["']og:description["'][^>]*>/i, '<meta property="og:description" content="' + DESCRIPTION + '">')
    .replace(/<meta\s+name=["']twitter:url["'][^>]*>/i, '<meta name="twitter:url" content="' + CANONICAL + '">')
    .replace(/<meta\s+name=["']twitter:title["'][^>]*>/i, '<meta name="twitter:title" content="' + TITLE + '">')
    .replace(/<meta\s+name=["']twitter:description["'][^>]*>/i, '<meta name="twitter:description" content="' + DESCRIPTION + '">');

  // Remove any existing canonical tag regardless of attribute order.
  output = output.replace(/<link\b[^>]*>/gi, (tag) => /\brel\s*=\s*["']?canonical\b/i.test(tag) ? '' : tag);

  const injectIntoHead = (html: string, tag: string): string => {
    const headOpen = /<head\b[^>]*>/i.exec(html);
    if (headOpen && typeof headOpen.index === 'number') {
      const insertAt = headOpen.index + headOpen[0].length;
      return html.slice(0, insertAt) + tag + html.slice(insertAt);
    }

    const htmlOpen = /<html\b[^>]*>/i.exec(html);
    if (htmlOpen && typeof htmlOpen.index === 'number') {
      const insertAt = htmlOpen.index + htmlOpen[0].length;
      return html.slice(0, insertAt) + '<head>' + tag + '</head>' + html.slice(insertAt);
    }

    return tag + html;
  };

  output = injectIntoHead(output, '<link rel="canonical" href="' + CANONICAL + '">');
  output = injectIntoHead(output, '<script id="solmint-pay-schema" type="application/ld+json">' + SEO_SCHEMA + '</script>');

  return output.replace(/<div id="root">[\s\S]*?<\/div>/i, '<div id="root">' + SEO_CONTENT + '</div>');
}

export async function onRequest(context: PageContext): Promise<Response> {
  const origin = await context.next();
  if (!origin.ok) return new Response('Unable to render page.', { status: 502 });
  const headers = new Headers(origin.headers);
  headers.set('Content-Type', 'text/html; charset=utf-8');
  headers.set('X-Robots-Tag', 'index, follow');
  headers.set('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');
  return new Response(inject(await origin.text()), { status: 200, headers });
}
