import { test, expect } from '@playwright/test';

const BASE = 'https://fixflow-9zf.pages.dev';
const EMAIL = 'resident1@greenview.in';
const PASSWORD = 'password123';

async function loginAsResident(page) {
  await page.goto('/login');
  await page.locator('input[name="email"]').fill(EMAIL);
  await page.locator('input[name="password"]').fill(PASSWORD);
  await page.getByRole('button', { name: /sign in/i }).click();
  await page.waitForURL(`${BASE}/resident/dashboard`, { timeout: 20000 });
}

test.describe('Resident flows', () => {
  test('Resident is redirected to /resident/dashboard after login', async ({ page }) => {
    await loginAsResident(page);
    await expect(page).toHaveURL(`${BASE}/resident/dashboard`);
  });

  test('Resident complaints list page is reachable', async ({ page }) => {
    await loginAsResident(page);
    await page.goto('/resident/complaints');
    await expect(page).toHaveURL(`${BASE}/resident/complaints`);
  });

  test('Resident new complaint form is reachable', async ({ page }) => {
    await loginAsResident(page);
    await page.goto('/resident/complaints/new');
    await expect(page).toHaveURL(`${BASE}/resident/complaints/new');
    await expect(page.locator('input[name="title"]')).toBeVisible();
    await expect(page.locator('textarea[name="description"]')).toBeVisible();
    await expect(page.locator('select[name="category_id"]')).toBeVisible();
    await expect(page.locator('select[name="priority"]')).toBeVisible();
    await expect(page.locator('input[name="location_description"]')).toBeVisible();
  });

  test('Resident new complaint shows validation on empty submit', async ({ page }) => {
    await loginAsResident(page);
    await page.goto('/resident/complaints/new');
    await page.getByRole('button', { name: /submit complaint/i }).click();
    await expect(page.locator('text=/title|description|category|location/i').first()).toBeVisible();
  });

  test('Resident notifications page is reachable', async ({ page }) => {
    await loginAsResident(page);
    await page.goto('/resident/notifications');
    await expect(page).toHaveURL(`${BASE}/resident/notifications`);
  });

  test('Resident profile page is reachable', async ({ page }) => {
    await loginAsResident(page);
    await page.goto('/resident/profile');
    await expect(page).toHaveURL(`${BASE}/resident/profile`);
  });

  test('Resident complaint detail page is reachable if complaints exist', async ({ page }) => {
    await loginAsResident(page);
    await page.goto('/resident/complaints');
    await page.waitForTimeout(2000);
    const firstComplaint = page.locator('a[href*="/complaints/"]').first();
    if ((await firstComplaint.count()) > 0) {
      await firstComplaint.click();
      await expect(page).toHaveURL(/\/complaints\//);
    }
  });

  test('Logout redirects to login', async ({ page }) => {
    await loginAsResident(page);
    await page.getByRole('button', { name: /sign out/i }).click();
    await expect(page).toHaveURL(`${BASE}/login`);
  });
});
