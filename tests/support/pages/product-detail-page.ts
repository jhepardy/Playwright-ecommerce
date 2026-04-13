import { expect, Locator, Page } from '@playwright/test';

export class ProductDetailPage {
  readonly addToCart: Locator;
  readonly cartMessage: Locator;
  readonly viewCart: Locator;

  constructor(private readonly page: Page) {
    this.addToCart = page.getByTestId('product-add-cart-btn');
    this.cartMessage = page.getByTestId('product-cart-message');
    this.viewCart = page.getByTestId('product-go-cart-link');
  }

  async expectLoaded() {
    await expect(this.page.getByTestId('product-detail-name')).toBeVisible();
  }

  async addCurrentProductToCart() {
    await this.addToCart.click();
    await expect(this.cartMessage).toContainText('Added to cart.');
  }
}
