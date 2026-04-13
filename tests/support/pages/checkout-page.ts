import { expect, Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async fillShippingDetails() {
    await this.page.getByTestId('checkout-full-name').fill('Playwright Tester');
    await this.page.getByTestId('checkout-address').fill('123 Automation Street');
    await this.page.getByTestId('checkout-city').fill('Manila');
  }

  async placeOrder() {
    await this.page.getByTestId('checkout-submit-btn').click();
    await expect(this.page).toHaveURL(/\/order-success/);
  }
}
