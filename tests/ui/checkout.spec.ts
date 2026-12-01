import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test('Complete order using POM', async ({ page }) => {

  const login = new LoginPage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  // Login
  await login.open();
  await login.login('standard_user', 'secret_sauce');

  // Add product
  await products.addBackpackToCart();

  // Open cart
  await products.openCart();

  // Checkout
  await cart.checkout();

  // Enter customer information
  await checkout.enterCustomerDetails(
    'Aslam',
    'K',
    '560001'
  );

  await checkout.continueCheckout();

  // Verify overview page
  await expect(page.locator('[data-test="title"]'))
    .toHaveText('Checkout: Overview');

  // Complete order
  await checkout.finishOrder();

  // Verify success message
  await expect(checkout.successMessage)
    .toHaveText('Thank you for your order!');

});