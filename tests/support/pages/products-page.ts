import { expect, Locator, Page } from '@playwright/test';

export class ProductsPage {
  readonly grid: Locator;
  readonly sort: Locator;

  constructor(private readonly page: Page) {
    this.grid = page.getByTestId('products-grid');
    this.sort = page.getByTestId('products-sort');
  }

  async expectLoaded() {
    await expect(this.page.getByTestId('products-heading')).toBeVisible();
    await expect(this.grid.or(this.page.getByTestId('products-empty'))).toBeVisible();
  }

  productCard(productId: number) {
    return this.page.getByTestId(`product-card-${productId}`);
  }

  async openProduct(productId: number) {
    await this.page.getByTestId(`product-card-link-${productId}`).click();
    await expect(this.page.getByTestId('product-detail-page')).toBeVisible();
  }
}
