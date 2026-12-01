
import { test, expect } from '@playwright/test';

test('TC03 - Verify product sorting', async ({ page }) => {

  await page.goto('/');

  await page.locator('#user-name').fill('standard_user');

  await page.locator('#password').fill('secret_sauce');

  await page.locator('#login-button').click();

  const sorting = page.locator(
    '[data-test="product-sort-container"]'
  );

  await sorting.selectOption('lohi');

  await expect(sorting).toHaveValue('lohi');

  const firstPrice = page.locator(
    '[data-test="inventory-item-price"]'
  ).first();

  await expect(firstPrice).toHaveText('$7.99');
});
