import type { Locator, Page } from "@playwright/test";

export class LoginModal {
  readonly root: Locator;
  readonly heading: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly memberIdField: Locator;
  readonly submit: Locator;
  readonly error: Locator;

  constructor(readonly page: Page) {
    this.root = page.locator("#login-modal");
    this.heading = page.locator("#login-modal-heading");
    this.email = page.locator("#login-email");
    this.password = page.locator("#login-password");
    this.memberIdField = this.root.getByPlaceholder("Member ID");
    this.submit = page.locator('#login-form button[type="submit"]');
    this.error = page.locator("#login-error-text");
  }

  async logIn(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}
