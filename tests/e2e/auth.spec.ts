import { expect, test } from '../support/fixtures';
import { uniqueUser } from '../support/data/test-users';

test.describe('Authentication UI', () => {
  test('redirects protected product catalog guests to login', async ({ page, loginPage }) => {
    await page.goto('/products');

    await expect(loginPage.email).toBeVisible();
    await expect(page).toHaveURL(/\/login/);
  });

  test('creates a new account from the registration page', async ({ page, registerPage, productsPage }) => {
    const user = uniqueUser('ui');

    await registerPage.goto();
    await registerPage.register(user.email, user.password);

    await expect(page).toHaveURL(/\/products/);
    await productsPage.expectLoaded();
    await expect(page.getByTestId('nav-user-email')).toContainText(user.email);
  });
});
