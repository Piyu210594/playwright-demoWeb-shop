import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  // Recording...
 
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Register' }).click();
  await expect(page.getByRole('heading', { name: 'Register' })).toBeVisible();
  await expect(page.getByText('Your Personal Details')).toBeVisible();
  await expect(page.getByText('Gender:')).toBeVisible();
  await expect(page.getByText('First name:')).toBeVisible();
  await expect(page.getByText('Last name:')).toBeVisible();
  await expect(page.getByText('Email:')).toBeVisible();
  await expect(page.getByText('Your Password')).toBeVisible();
  await expect(page.getByText('Password:', { exact: true })).toBeVisible();
  await expect(page.getByText('Confirm password:')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Register' })).toBeVisible();


  await page.getByRole('button', { name: 'Register' }).click();
  await expect(page.locator('body')).toContainText('First name is required.');
  await expect(page.locator('body')).toContainText('Last name is required.');
  await expect(page.locator('body')).toContainText('Email is required.');
  await expect(page.locator('body')).toContainText('Password is required.');
  await expect(page.locator('body')).toContainText('Password is required.');

  
  await page.getByRole('radio', { name: 'Female' }).check();
  await page.getByRole('textbox', { name: 'First name:' }).click();
  await page.getByRole('textbox', { name: 'First name:' }).fill('Piyu');
  await page.getByRole('textbox', { name: 'Last name:' }).click();
  await page.getByRole('textbox', { name: 'Last name:' }).fill('Mahida');
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('piyu2134@gmail.com');
  await page.getByRole('textbox', { name: 'Password:', exact: true }).click();
  await page.getByRole('textbox', { name: 'Password:', exact: true }).fill('piyu123');
  await page.getByRole('textbox', { name: 'Confirm password:' }).click();
  await page.getByRole('textbox', { name: 'Confirm password:' }).fill('piyu123');
  await page.getByRole('button', { name: 'Register' }).click();
  await expect(page.getByText('Your registration completed')).toBeVisible();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('link', { name: 'piyu2134@gmail.com' })).toBeVisible();
  await expect(page.locator('body')).toContainText('piyu2134@gmail.com');
  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
  await page.getByRole('link', { name: 'Log out' }).click();
  await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
});