import { expect, Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  async goto() {
    await this.page.goto('/cart');
    await expect(this.page.getByTestId('cart-heading')).toBeVisible();
  }

  async expectLine(productId: number) {
    await expect(this.page.getByTestId(`cart-row-${productId}`).or(this.page.getByTestId(`cart-mobile-${productId}`))).toBeVisible();
  }

  async checkout() {
    await this.page.getByTestId('cart-checkout-link').click();
    await expect(this.page.getByTestId('checkout-heading')).toBeVisible();
  }
}
