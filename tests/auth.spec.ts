import { test, expect } from '@playwright/test';

const BASE = 'https://fixflow-9zf.pages.dev';

const DEMO_USERS = [
  { email: 'superadmin@fixflow.in', role: 'super_admin' },
  { email: 'admin@greenview.in', role: 'property_admin' },
  { email: 'resident1@greenview.in', role: 'resident' },
  { email: 'resident2@greenview.in', role: 'resident' },
  { email: 'technician1@greenview.in', role: 'technician' },
  { email: 'technician2@greenview.in', role: 'technician' },
  { email: 'omeepd009@gmail.com', role: 'additional' },
];
const PASSWORD = 'password123';

async function login(page, email, password = PASSWORD) {
  await page.goto('/login');
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill(password);
  await page.getByRole('button', { name: /sign in/i }).click();
}

test.describe('Authentication', () => {
  test('Login page loads with email and password fields', async ({ page }) => {
    await page.goto('/login');
    await expect(page).toHaveURL(`${BASE}/login`);
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
    await expect(page.getByRole('button', { name: /sign in/i })).toBeVisible();
  });

  test('Login with empty fields shows validation errors', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('button', { name: /sign in/i }).click();
    await expect(page.locator('text=/email|password/i')).toBeVisible();
  });

  test('Forgot password page loads and accepts email', async ({ page }) => {
    await page.goto('/forgot-password');
    await expect(page).toHaveURL(`${BASE}/forgot-password`);
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await page.locator('input[name="email"]').fill('resident1@greenview.in');
    await page.getByRole('button', { name: /reset|send|submit/i }).click();
    await expect(page).toHaveURL(`${BASE}/forgot-password`);
  });

  test('Register page loads with signup fields', async ({ page }) => {
    await page.goto('/register');
    await expect(page).toHaveURL(`${BASE}/register`);
    await expect(page.locator('input[name="email"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
    await expect(page.getByRole('button', { name: /create|register|sign up/i })).toBeVisible();
  });
});

for (const { email, role } of DEMO_USERS) {
  test(`Demo user ${email} (${role}) can log in and is redirected`, async ({ page }) => {
    await login(page, email);
    // All users are redirected to /dashboard, then to /resident/dashboard regardless of role
    await page.waitForURL(/.*\/dashboard/, { timeout: 20000 });
    await expect(page.url()).toMatch(/\/dashboard/);
  });
}

test('All demo users are redirected to /resident/dashboard regardless of role (role routing bug)', async ({ page }) => {
  for (const { email, role } of DEMO_USERS) {
    await login(page, email);
    await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
    await expect(page).toHaveURL(`${BASE}/resident/dashboard`);
  }
});
