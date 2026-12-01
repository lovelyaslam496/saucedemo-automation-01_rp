
import { test, expect } from '@playwright/test';

test('Verify invalid login credentials', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('invalid_user');

  await page.locator('#password').fill('wrong_password');

  await page.locator('#login-button').click();

  const errorMessage = page.locator('[data-test="error"]');

  await expect(errorMessage).toBeVisible();

  await expect(errorMessage).toContainText(
    'Username and password do not match'
  );
});
