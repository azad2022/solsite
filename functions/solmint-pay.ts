type PageContext = { next: () => Promise<Response> };

const TITLE = 'درگاه پرداخت ارز دیجیتال سولمینت پی | Solmint Pay';
const DESCRIPTION = 'معرفی درگاه پرداخت رمزارزی Solmint Pay برای کسب‌وکارها؛ مدیریت لینک پرداخت، فاکتور، صفحه پرداخت میزبانی‌شده، تراکنش‌ها و اتصال API روی شبکه سولانا.';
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
  '<p>Solmint Pay ابزارهای دریافت و مدیریت پرداخت رمزارزی را در شبکه سولانا در اختیار پذیرندگان قرار می‌دهد؛ از لینک پرداخت و فاکتور تا صفحه پرداخت میزبانی‌شده، گزارش تراکنش‌ها و ابزارهای اتصال برنامه‌نویسی.</p></header>' +
  '<section><h2>قابلیت‌های درگاه پرداخت سولمینت</h2><ul>' +
  '<li>ایجاد و اشتراک‌گذاری لینک پرداخت برای مشتریان</li><li>مدیریت فاکتورها و پیگیری وضعیت پرداخت</li>' +
  '<li>صفحه پرداخت میزبانی‌شده و تجربه پرداخت مشتری</li><li>مدیریت رویدادهای پرداخت از طریق وب‌هوک</li>' +
  '<li>مستندات فنی و ابزارهای اتصال API</li><li>پشتیبانی محصول از SOL، USDC و USDT روی شبکه سولانا</li>' +
  '</ul></section><section><h2>پرداخت رمزارزی روی شبکه سولانا</h2>' +
  '<p>دارایی‌های پرداختی پیکربندی‌شده برای محصول شامل SOL، USDC و USDT روی شبکه سولانا هستند. پذیرنده و پرداخت‌کننده باید شبکه و دارایی درج‌شده در فاکتور را پیش از پرداخت بررسی کنند.</p></section>' +
  '<section><h2>ورود به پنل پذیرندگان و مستندات فنی</h2><p><a href="/pay">ورود به پنل Solmint Pay</a> برای دسترسی به بخش‌های مدیریتی و <a href="/api-docs/">مستندات فنی API</a> برای بررسی مسیرهای اتصال در دسترس است.</p></section>' +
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

  // Replace any canonical link regardless of minifier attribute order.
  output = output.replace(/<link\b(?=[^>]*\brel=["'][^"']*\bcanonical\b[^"']*["'])[^>]*>/gi, '');
  const canonicalTag = '<link rel="canonical" href="' + CANONICAL + '">';
  const headCloseIndex = output.lastIndexOf('</head>');
  if (headCloseIndex >= 0) output = output.slice(0, headCloseIndex) + canonicalTag + output.slice(headCloseIndex);

  const schemaScript = '<script id="solmint-pay-schema" type="application/ld+json">' + SEO_SCHEMA + '</script>';
  const schemaHeadCloseIndex = output.lastIndexOf('</head>');
  if (schemaHeadCloseIndex >= 0) {
    output = output.slice(0, schemaHeadCloseIndex) + schemaScript + output.slice(schemaHeadCloseIndex);
  } else {
    output = schemaScript + output;
  }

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
