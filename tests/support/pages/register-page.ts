import { expect, Locator, Page } from '@playwright/test';

export class RegisterPage {
  readonly email: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.email = page.getByTestId('register-email');
    this.password = page.getByTestId('register-password');
    this.submit = page.getByTestId('register-btn');
    this.error = page.getByTestId('register-error');
  }

  async goto() {
    await this.page.goto('/register');
    await expect(this.page.getByTestId('register-heading')).toBeVisible();
  }

  async register(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}
