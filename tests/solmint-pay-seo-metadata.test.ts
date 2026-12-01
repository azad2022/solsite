import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const HOME_TITLE = "سولمینت | درگاه پرداخت رمزارزی Solmint Pay و اکوسیستم سولانا";
const PAY_TITLE = "درگاه پرداخت رمزارزی Solmint Pay برای کسب‌وکارها | سولمینت";
const HOME_DESCRIPTION = "سولمینت، اکوسیستم محصولات سولانا با تمرکز بر درگاه پرداخت رمزارزی Solmint Pay؛ آشنایی با محصول اصلی، ابزارهای مکمل و آموزش‌های کاربردی.";
const PAY_DESCRIPTION = "درگاه پرداخت رمزارزی Solmint Pay برای کسب‌وکارها؛ ساخت لینک پرداخت و فاکتور، پیگیری تراکنش‌ها و اتصال نرم‌افزاری از طریق API و وب‌هوک روی شبکه سولانا.";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");

test("homepage and Solmint Pay landing page use distinct search titles", () => {
  const routeSeo = read("../src/utils/seoManager.ts");
  const homepageHtml = read("../index.html");
  const payFunction = read("../functions/solmint-pay.ts");

  assert.notEqual(HOME_TITLE, PAY_TITLE);
  assert.ok(routeSeo.includes(`title: '${HOME_TITLE}'`));
  assert.ok(routeSeo.includes(`title: '${PAY_TITLE}'`));
  assert.ok(homepageHtml.includes(`<title>${HOME_TITLE}</title>`));
  assert.ok(homepageHtml.includes(`<meta property="og:title" content="${HOME_TITLE}" />`));
  assert.ok(homepageHtml.includes(`<meta name="twitter:title" content="${HOME_TITLE}" />`));
  assert.ok(payFunction.includes(`const TITLE = '${PAY_TITLE}';`));
});

test("homepage descriptions are aligned across route SEO and static HTML", () => {
  const routeSeo = read("../src/utils/seoManager.ts");
  const homepageHtml = read("../index.html");

  assert.ok(routeSeo.includes(`description: '${HOME_DESCRIPTION}'`));
  assert.ok(homepageHtml.includes(`<meta name="description" content="${HOME_DESCRIPTION}" />`));
  assert.ok(homepageHtml.includes(`<meta property="og:description" content="${HOME_DESCRIPTION}" />`));
  assert.ok(homepageHtml.includes(`<meta name="twitter:description" content="${HOME_DESCRIPTION}" />`));
});

test("Solmint Pay description is aligned across client SEO and Cloudflare Pages SSR", () => {
  const routeSeo = read("../src/utils/seoManager.ts");
  const payFunction = read("../functions/solmint-pay.ts");

  assert.ok(routeSeo.includes(`description: '${PAY_DESCRIPTION}'`));
  assert.ok(payFunction.includes(`const DESCRIPTION = '${PAY_DESCRIPTION}';`));
  assert.ok(payFunction.includes("name: TITLE, description: DESCRIPTION"));
  assert.ok(payFunction.includes("og:title"));
  assert.ok(payFunction.includes("twitter:title"));
});
