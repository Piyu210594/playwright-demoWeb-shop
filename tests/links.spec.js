import { test, expect } from '@playwright/test';

test('verify links visibility and texts', async ({ page }) => {
  await page.locator('body').click();
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Register' }).click();
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Shopping cart (0)' }).click();
  await expect(page.locator('body')).toContainText('Register');
  await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
  await page.getByRole('link', { name: 'Register' }).click();
  await expect(page.getByRole('link', { name: 'Register' })).toBeVisible();
  await expect(page.locator('body')).toContainText('Log in');
  await expect(page.getByRole('link', { name: 'Shopping cart (0)' })).toBeVisible();
  await expect(page.locator('#topcartlink')).toContainText('Shopping cart');
  await expect(page.getByRole('link', { name: 'Wishlist (0)' })).toBeVisible();
  await expect(page.locator('body')).toContainText('Wishlist');
 
});
