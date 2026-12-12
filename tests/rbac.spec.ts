import { test, expect } from '@playwright/test';

const BASE = 'https://fixflow-9zf.pages.dev';

const LOGIN_EMAIL = 'resident1@greenview.in';
const LOGIN_PASSWORD = 'password123';

async function login(page, email = LOGIN_EMAIL, password = LOGIN_PASSWORD) {
  await page.goto('/login');
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole('button', { name: /sign in/i }).click();
}

test.describe('Role-based access control', () => {
  test('Unauthenticated user accessing resident route is redirected to login', async ({ page }) => {
    await page.goto('/resident/dashboard');
    await expect(page).toHaveURL(`${BASE}/login`);
  });

  test('Unauthenticated user accessing admin route is redirected to login', async ({ page }) => {
    await page.goto('/admin/dashboard');
    await expect(page).toHaveURL(`${BASE}/login`);
  });

  test('Unauthenticated user accessing technician route is redirected to login', async ({ page }) => {
    await page.goto('/technician/dashboard');
    await expect(page).toHaveURL(`${BASE}/login`);
  });

  test('Unauthenticated user accessing super-admin route is redirected to login', async ({ page }) => {
    await page.goto('/super-admin/dashboard');
    await expect(page).toHaveURL(`${BASE}/login`);
  });

  test('Authenticated user can access public pages without redirect', async ({ page }) => {
    await login(page);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await page.goto('/features');
    await expect(page).toHaveURL(`${BASE}/features`);
  });

  test('Root loads landing page when unauthenticated', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(`${BASE}/`);
  });

  test('After login, resident is at /resident/dashboard', async ({ page }) => {
    await login(page);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await expect(page).toHaveURL(`${BASE}/resident/dashboard`);
  });

  test('Resident can navigate to technician route but is redirected to resident dashboard', async ({ page }) => {
    await login(page);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await page.goto('/technician/dashboard');
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 15000 });
    await expect(page).toHaveURL(`${BASE}/resident/dashboard`);
  });

  test('Resident can navigate to admin route but is redirected to resident dashboard', async ({ page }) => {
    await login(page);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await page.goto('/admin/dashboard');
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 15000 });
    await expect(page).toHaveURL(`${BASE}/resident/dashboard`);
  });

  test('Resident can navigate to super-admin route but is redirected to resident dashboard', async ({ page }) => {
    await login(page);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await page.goto('/super-admin/dashboard');
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 15000 });
    await expect(page).toHaveURL(`${BASE}/resident/dashboard`);
  });
});
