import { test, expect } from '@playwright/test';

test('Capture SauceDemo screenshot', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await expect(page.locator('#login-button')).toBeVisible();

  await page.screenshot({
    path: 'screenshots/login-page.png',
    fullPage: true
  });

});
