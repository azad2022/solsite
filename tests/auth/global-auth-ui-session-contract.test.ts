import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const authClientSource = readFileSync(resolve(process.cwd(), 'src/utils/authClient.ts'), 'utf8');
const headerSource = readFileSync(resolve(process.cwd(), 'src/components/Header.tsx'), 'utf8');
const appSource = readFileSync(resolve(process.cwd(), 'src/App.tsx'), 'utf8');

test('Better Auth session is an authenticated UI signal independent of application profile resolution', () => {
  assert.match(authClientSource, /authClient\.useSession\(\)/);
  assert.match(authClientSource, /isAuthenticated:\s*boolean/);
  assert.match(authClientSource, /return \{\s*user,/s);
  assert.match(authClientSource, /maxAttempts = 5/);
});

test('Header does not show login/register while a Better Auth session exists', () => {
  assert.match(headerSource, /authClient\.useSession\(\)/);
  assert.match(headerSource, /const isAuthenticated = Boolean\(authSession\.data\?\.user\)/);
  assert.match(headerSource, /currentUser \? [\s\S]* : isAuthenticated \?/);

  const authenticatedDesktopBranch = /: isAuthenticated \? <div[\s\S]*?onClick=\{\(\) => void onLogout\(\)\}/;
  const authenticatedMobileBranch = /: isAuthenticated \? <div[\s\S]*?onClick=\{\(\) => void onLogout\(\)\}/g;

  assert.match(headerSource, authenticatedDesktopBranch);
  assert.ok([...headerSource.matchAll(authenticatedMobileBranch)].length >= 1);

  const guestLoginBranch = /: <button[^>]*title="ورود مدیریت سایت"/g;
  const guestBranches = [...headerSource.matchAll(guestLoginBranch)].length;
  assert.equal(guestBranches, 2, 'desktop and mobile admin login branches must remain explicit fallback branches');
});


test('Public Pay marketing entry stays separate while the dashboard remains authenticated', () => {
  assert.ok(headerSource.includes('data-nav-key="pay" href="/solmint-pay"'));
  assert.ok(headerSource.includes('>درگاه پرداخت</a>') || headerSource.includes('>درگاه پرداخت</button>'));
  assert.ok(appSource.includes("const isPayPath = (path: string) => path === '/pay' || path.startsWith('/pay/')"));
  assert.ok(appSource.includes("const isPublicPayPath = (path: string) => {"));
  assert.ok(appSource.includes("return route.kind === 'payment-link' || (route.kind === 'checkout' && Boolean(route.intentId));"));
  assert.ok(appSource.includes("if (isPayPath(normalizedPath) && !isPublicPayPath(normalizedPath) && (authPending || !applicationSessionUser))"));
  assert.ok(appSource.includes("if (!isPayPath(currentPath) || isPublicPayPath(currentPath) || authPending || applicationSessionUser) return;"));
  assert.ok(appSource.includes("if (payRouteActive && !isPublicPayPath(currentPath) && authPending)"));
  assert.ok(appSource.includes("if (payRouteActive && !isPublicPayPath(currentPath) && !applicationSessionUser)"));
  assert.ok(appSource.includes('setPendingPayPath(normalizedPath)'));
  assert.ok(appSource.includes('setIsAdminModalOpen(true)'));
  assert.ok(appSource.includes("setCurrentPath('/');"));
});
