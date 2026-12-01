
import { test, expect } from '@playwright/test';

test('TC01 - Verify valid login', async ({ page }) => {

  await page.goto('/');

  await page.locator('#user-name').fill('standard_user');

  await page.locator('#password').fill('secret_sauce');

  await page.locator('#login-button').click();

  await expect(page).toHaveURL(/inventory.html/);

  await expect(
    page.locator('.title')
  ).toHaveText('Products');
});

test('TC02 - Verify invalid login', async ({ page }) => {

  await page.goto('/');

  await page.locator('#user-name').fill('invalid_user');

  await page.locator('#password').fill('wrong_password');

  await page.locator('#login-button').click();

  await expect(
    page.locator('[data-test="error"]')
  ).toBeVisible();
});
