import { expect, test } from '../support/fixtures';

test.describe('Products API', () => {
  test('returns products using the documented response wrapper', async ({ api }) => {
    const products = await api.products();

    expect(Array.isArray(products)).toBe(true);
    for (const product of products) {
      expect(product).toEqual(
        expect.objectContaining({
          id: expect.any(Number),
          name: expect.any(String),
          price: expect.any(Number),
          stock: expect.any(Number),
        })
      );
    }
  });

  test('returns a product detail record for a seeded product', async ({ api }) => {
    const products = await api.products();
    test.skip(products.length === 0, 'No seeded products are available.');

    const product = await api.product(products[0].id);

    expect(product.id).toBe(products[0].id);
    expect(product.name).toBeTruthy();
  });
});
