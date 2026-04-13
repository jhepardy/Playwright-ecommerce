import { expect, test } from '../support/fixtures';
import { seedBrowserSession } from '../support/auth';
import { uniqueUser } from '../support/data/test-users';

test.describe('Cart and checkout UI', () => {
  test('adds an in-stock product to cart and places an order', async ({
    api,
    page,
    productsPage,
    productDetailPage,
    cartPage,
    checkoutPage,
  }) => {
    const products = await api.products();
    const purchasable = products.find((product) => product.stock > 0);
    test.skip(!purchasable, 'No in-stock seeded products are available.');
    if (!purchasable) return;

    const session = await api.register(uniqueUser('checkout'));
    await seedBrowserSession(page, session);

    await page.goto('/products');
    await productsPage.openProduct(purchasable.id);
    await productDetailPage.addCurrentProductToCart();
    await productDetailPage.viewCart.click();

    await cartPage.expectLine(purchasable.id);
    await expect(page.getByTestId('cart-total')).toBeVisible();
    await cartPage.checkout();

    await checkoutPage.fillShippingDetails();
    await checkoutPage.placeOrder();
    await expect(page.getByText(/order/i)).toBeVisible();
  });
});
