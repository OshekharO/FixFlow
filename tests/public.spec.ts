import { test, expect } from '@playwright/test';

const BASE = 'https://fixflow-9zf.pages.dev';

test.describe('Public pages', () => {
  test('Landing page loads with hero heading', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(`${BASE}/`);
    await expect(page.getByRole('heading', { name: /maintenance issues, managed/i })).toBeVisible();
  });

  test('Features page loads with heading', async ({ page }) => {
    await page.goto('/features');
    await expect(page).toHaveURL(`${BASE}/features`);
    await expect(page.getByRole('heading')).toBeVisible();
  });

  test('How it works page loads with heading', async ({ page }) => {
    await page.goto('/how-it-works');
    await expect(page).toHaveURL(`${BASE}/how-it-works`);
    await expect(page.getByRole('heading')).toBeVisible();
  });

  test('About page loads with heading', async ({ page }) => {
    await page.goto('/about');
    await expect(page).toHaveURL(`${BASE}/about`);
    await expect(page.getByRole('heading')).toBeVisible();
  });

  test('Contact page loads with heading', async ({ page }) => {
    await page.goto('/contact');
    await expect(page).toHaveURL(`${BASE}/contact`);
    await expect(page.getByRole('heading')).toBeVisible();
  });

  test('Privacy page loads with heading', async ({ page }) => {
    await page.goto('/privacy');
    await expect(page).toHaveURL(`${BASE}/privacy`);
    await expect(page.getByRole('heading')).toBeVisible();
  });

  test('Terms page loads with heading', async ({ page }) => {
    await page.goto('/terms');
    await expect(page).toHaveURL(`${BASE}/terms`);
    await expect(page.getByRole('heading')).toBeVisible();
  });

  test('Navigation links are present on landing', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: /features/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /how it works/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /about/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /contact/i }).first()).toBeVisible();
  });

  test('Landing has a sign-in / get started CTA', async ({ page }) => {
    await page.goto('/');
    const cta = page.getByRole('link', { name: /sign in|get started|login|try free/i });
    await expect(cta.first()).toBeVisible();
  });
});
