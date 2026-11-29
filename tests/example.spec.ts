
import { test, expect } from '@playwright/test';


test('SauceDemo login test', async ({ page }) => {

  // Open SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // Enter username
  await page.locator('#user-name').fill('standard_user');

  // Enter password
  await page.locator('#password').fill('secret_sauce');

  // Click login
  await page.locator('#login-button').click();

  // Verify product page
  await expect(page).toHaveURL(/inventory.html/);

});


// ===  2. Practical: Test invalid login


test('Verify invalid login', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');

  await page.locator('#password').fill('wrong123');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('[data-test="error"]'))
    .toBeVisible();

});


// ===  3. Practical: Test empty username


test('Verify empty username validation', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.locator('#password').fill('secret_sauce');

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.locator('[data-test="error"]'))
    .toContainText('Username is required');

});


// ===  4. Practical assignment – Verify SauceDemo login page


test('Verify login page elements', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  // Verify username field
  await expect(page.locator('#user-name')).toBeVisible();

  // Verify password field
  await expect(page.locator('#password')).toBeVisible();

  // Verify login button
  await expect(page.locator('#login-button')).toBeVisible();

  // Verify login button is enabled
  await expect(page.locator('#login-button')).toBeEnabled();

  // Verify username input value
  await page.locator('#user-name').fill('standard_user');

  await expect(page.locator('#user-name'))
    .toHaveValue('standard_user');

});


// ===   5. Add a product to the cart


test('Verify add product to cart', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');

  await page.locator('#password').fill('secret_sauce');

  await page.locator('#login-button').click();

  // Verify Products page
  await expect(page.locator('[data-test="title"]'))
    .toHaveText('Products');

  // Add first product to cart
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Verify cart count
  await expect(page.locator('.shopping_cart_badge'))
    .toHaveText('1');

});


// ===   6. Verify the product in the cart


test('Verify product in cart', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');

  await page.locator('#password').fill('secret_sauce');

  await page.locator('#login-button').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await page.locator('.shopping_cart_link').click();

  // Verify cart page
  await expect(page.locator('[data-test="title"]'))
    .toHaveText('Your Cart');

  // Verify product name
  await expect(page.locator('[data-test="inventory-item-name"]'))
    .toHaveText('Sauce Labs Backpack');

});


// ===   7. Remove Product and Checkout Automation


test('Verify remove product from cart', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Add product
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Open cart
  await page.locator('.shopping_cart_link').click();

  // Remove product
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

  // Verify product is removed
  await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(0);

  // Verify cart badge is removed
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);

});



// ===   8. Checkout information


test('Verify checkout information', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Add product
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  // Open cart and checkout
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();

  // Enter customer information
  await page.locator('#first-name').fill('Aslam');
  await page.locator('#last-name').fill('K');
  await page.locator('#postal-code').fill('560001');

  // Continue
  await page.locator('[data-test="continue"]').click();

  // Verify checkout overview
  await expect(page.locator('[data-test="title"]'))
    .toHaveText('Checkout: Overview');

});


// ===   9. Complete the order 


test('Verify successful order completion', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="checkout"]').click();

  await page.locator('#first-name').fill('Aslam');
  await page.locator('#last-name').fill('K');
  await page.locator('#postal-code').fill('560001');

  await page.locator('[data-test="continue"]').click();

  // Finish order
  await page.locator('[data-test="finish"]').click();

  // Verify successful order
  await expect(page.locator('[data-test="complete-header"]'))
    .toHaveText('Thank you for your order!');

});


// ===   10. 


// ===   


// ===   


// ===   


// ===   


