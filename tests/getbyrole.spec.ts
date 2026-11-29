import { test, expect } from '@playwright/test';



test('Verify login using getByRole', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.getByRole('textbox', { name: 'Username' })
    .fill('standard_user');

  await page.locator('#password').fill('secret_sauce');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory.html/);

});