import type { Locator, Page } from "@playwright/test";

export type JoinDetails = {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  city: string;
};

export class JoinModal {
  readonly root: Locator;
  readonly heading: Locator;
  readonly submit: Locator;
  readonly error: Locator;
  readonly issuedBox: Locator;

  constructor(readonly page: Page) {
    this.root = page.locator("#invite-modal");
    this.heading = page.locator("#invite-modal-heading");
    this.submit = page.locator('#inv-form button[type="submit"]');
    this.error = page.locator("#inv-error");
    this.issuedBox = page.locator("#inv-issued-box");
  }

  async fill(d: JoinDetails) {
    await this.page.locator("#inv-name").fill(d.name);
    await this.page.locator("#inv-email").fill(d.email);
    await this.page.locator("#inv-phone").fill(d.phone);
    await this.page.locator("#inv-password").fill(d.password);
    await this.page.locator("#inv-password2").fill(d.confirmPassword);
    await this.page.locator("#inv-city").fill(d.city);
  }
}
