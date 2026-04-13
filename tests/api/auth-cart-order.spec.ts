import { expect, test } from '../support/fixtures';
import { uniqueUser } from '../support/data/test-users';

test.describe('Authenticated commerce API', () => {
  test('registers a user, adds a product to cart, and creates an order', async ({ api }) => {
    const products = await api.products();
    const purchasable = products.find((product) => product.stock > 0);
    test.skip(!purchasable, 'No in-stock seeded products are available.');
    if (!purchasable) return;

    const user = uniqueUser('api');
    const session = await api.register(user);

    expect(session.token).toBeTruthy();
    expect(session.refreshToken).toBeTruthy();
    expect(session.user.email).toBe(user.email);

    await api.addToCart(session, purchasable.id, 1);
    const cart = await api.cart(session);
    expect(cart.data.items).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          productId: purchasable.id,
          quantity: 1,
        }),
      ])
    );

    const order = await api.createOrder(session);
    expect(order.data.order).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        total: expect.any(Number),
      })
    );
  });
});
