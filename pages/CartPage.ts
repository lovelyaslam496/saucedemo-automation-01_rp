import { Page, Locator } from '@playwright/test';

export class CartPage {

  readonly page: Page;
  readonly cartTitle: Locator;
  readonly productName: Locator;
  readonly removeButton: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartTitle = page.locator('[data-test="title"]');
    this.productName = page.locator(
      '[data-test="inventory-item-name"]'
    );
    this.removeButton = page.locator(
      '[data-test="remove-sauce-labs-backpack"]'
    );
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async removeProduct() {
    await this.removeButton.click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}