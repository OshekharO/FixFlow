import { test, expect } from '@playwright/test';

const BASE = 'https://fixflow-9zf.pages.dev';

const TECHNICIAN_EMAIL = 'technician1@greenview.in';
const ADMIN_EMAIL = 'admin@greenview.in';
const SUPERADMIN_EMAIL = 'superadmin@fixflow.in';
const PASSWORD = 'password123';

async function login(page, email, password = PASSWORD) {
  await page.goto('/login');
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole('button', { name: /sign in/i }).click();
}

test.describe('Technician flows (role routing bug: all users land at resident dashboard)', () => {
  test('Technician login redirects to /resident/dashboard instead of /technician/dashboard', async ({ page }) => {
    await login(page, TECHNICIAN_EMAIL);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await expect(page).toHaveURL(`${BASE}/resident/dashboard`);
  });

  test('Technician cannot reach technician dashboard - redirected to resident dashboard', async ({ page }) => {
    await login(page, TECHNICIAN_EMAIL);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await page.goto('/technician/dashboard');
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 15000 });
    await expect(page).toHaveURL(`${BASE}/resident/dashboard`);
  });

  test('Technician jobs route redirects to resident dashboard', async ({ page }) => {
    await login(page, TECHNICIAN_EMAIL);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await page.goto('/technician/jobs');
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 15000 });
    await expect(page).toHaveURL(`${BASE}/resident/dashboard`);
  });

  test('Technician logout redirects to login', async ({ page }) => {
    await login(page, TECHNICIAN_EMAIL);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await page.getByRole('button', { name: /sign out/i }).click();
    await expect(page).toHaveURL(`${BASE}/login`);
  });
});

test.describe('Admin flows (role routing bug: all users land at resident dashboard)', () => {
  test('Admin login redirects to /resident/dashboard instead of /admin/dashboard', async ({ page }) => {
    await login(page, ADMIN_EMAIL);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await expect(page).toHaveURL(`${BASE}/resident/dashboard`);
  });

  test('Admin cannot reach admin dashboard - redirected to resident dashboard', async ({ page }) => {
    await login(page, ADMIN_EMAIL);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await page.goto('/admin/dashboard');
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 15000 });
    await expect(page).toHaveURL(`${BASE}/resident/dashboard`);
  });

  const ADMIN_ROUTES = [
    '/admin/complaints', '/admin/technicians', '/admin/residents',
    '/admin/properties', '/admin/buildings', '/admin/units',
    '/admin/categories', '/admin/sla-rules', '/admin/escalation-rules',
    '/admin/analytics', '/admin/recurring-issues', '/admin/notifications',
    '/admin/audit-logs', '/admin/settings',
  ];

  for (const route of ADMIN_ROUTES) {
    test(`Admin route ${route} redirects to resident dashboard`, async ({ page }) => {
      await login(page, ADMIN_EMAIL);
      await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
      await page.goto(route);
      await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 15000 });
      await expect(page).toHaveURL(`${BASE}/resident/dashboard`);
    });
  }

  test('Admin logout redirects to login', async ({ page }) => {
    await login(page, ADMIN_EMAIL);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await page.getByRole('button', { name: /sign out/i }).click();
    await expect(page).toHaveURL(`${BASE}/login`);
  });
});

test.describe('Super Admin flows (role routing bug: all users land at resident dashboard)', () => {
  test('Super admin login redirects to /resident/dashboard instead of /super-admin/dashboard', async ({ page }) => {
    await login(page, SUPERADMIN_EMAIL);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await expect(page).toHaveURL(`${BASE}/resident/dashboard`);
  });

  test('Super admin cannot reach super-admin dashboard - redirected to resident dashboard', async ({ page }) => {
    await login(page, SUPERADMIN_EMAIL);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await page.goto('/super-admin/dashboard');
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 15000 });
    await expect(page).toHaveURL(`${BASE}/resident/dashboard`);
  });

  const SUPER_ADMIN_ROUTES = [
    '/super-admin/dashboard', '/super-admin/organizations',
    '/super-admin/users', '/super-admin/settings',
  ];

  for (const route of SUPER_ADMIN_ROUTES) {
    test(`Super admin route ${route} redirects to resident dashboard`, async ({ page }) => {
      await login(page, SUPERADMIN_EMAIL);
      await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
      await page.goto(route);
      await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 15000 });
      await expect(page).toHaveURL(`${BASE}/resident/dashboard`);
    });
  }

  test('Super admin logout redirects to login', async ({ page }) => {
    await login(page, SUPERADMIN_EMAIL);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await page.getByRole('button', { name: /sign out/i }).click();
    await expect(page).toHaveURL(`${BASE}/login`);
  });
});
