import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';

test('Verify shopping cart using POM', async ({ page }) => {

  const login = new LoginPage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);

  // Login
  await login.open();
  await login.login('standard_user', 'secret_sauce');

  // Verify products page
  await expect(products.pageTitle).toHaveText('Products');

  // Add product
  await products.addBackpackToCart();

  // Verify cart count
  await expect(products.cartBadge).toHaveText('1');

  // Open cart
  await products.openCart();

  // Verify cart details
  await expect(cart.cartTitle).toHaveText('Your Cart');
  await expect(cart.productName).toHaveText('Sauce Labs Backpack');

});