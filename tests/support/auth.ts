import { Page } from '@playwright/test';
import { AuthSession } from './api/ecommerce-api';

export async function seedBrowserSession(page: Page, session: AuthSession) {
  await page.goto('/');
  await page.evaluate((auth) => {
    localStorage.setItem('ec_access_token', auth.token);
    localStorage.setItem('ec_refresh_token', auth.refreshToken);
    localStorage.setItem('ec_user', JSON.stringify(auth.user));
    window.dispatchEvent(new Event('ec-auth-change'));
  }, session);
}
