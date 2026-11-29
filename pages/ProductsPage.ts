import { Page, Locator } from '@playwright/test';

export class ProductsPage {

  readonly page: Page;
  readonly pageTitle: Locator;
  readonly backpackButton: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.backpackButton = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]'
    );
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async verifyProductsPage() {
    await this.pageTitle.waitFor();
  }

  async addBackpackToCart() {
    await this.backpackButton.click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}