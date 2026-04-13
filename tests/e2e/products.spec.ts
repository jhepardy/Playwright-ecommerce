import { expect, test } from '../support/fixtures';
import { seedBrowserSession } from '../support/auth';
import { uniqueUser } from '../support/data/test-users';

test.describe('Product catalog UI', () => {
  test('shows seeded products and opens product detail', async ({ api, page, productsPage, productDetailPage }) => {
    const products = await api.products();
    test.skip(products.length === 0, 'No seeded products are available.');

    const session = await api.register(uniqueUser('catalog'));
    await seedBrowserSession(page, session);

    await page.goto('/products');
    await productsPage.expectLoaded();
    await expect(productsPage.productCard(products[0].id)).toBeVisible();

    await productsPage.openProduct(products[0].id);
    await productDetailPage.expectLoaded();
    await expect(page.getByTestId('product-detail-name')).toContainText(products[0].name);
  });

  test('sorts products by price from low to high', async ({ api, page, productsPage }) => {
    const products = await api.products();
    test.skip(products.length < 2, 'At least two seeded products are needed to validate sorting.');

    const session = await api.register(uniqueUser('sort'));
    await seedBrowserSession(page, session);

    await page.goto('/products');
    await productsPage.expectLoaded();
    await productsPage.sort.selectOption('price-asc');

    const prices = await page.locator('[data-testid^="product-card-price-"]').evaluateAll((nodes) =>
      nodes.map((node) => Number((node.textContent ?? '').replace(/[^0-9.]/g, '')))
    );
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });
});
