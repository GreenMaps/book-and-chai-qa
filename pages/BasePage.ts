import { expect, type Locator, type Page } from "@playwright/test";

/** What every screen of the member site shares: header, language switch, footer. */
export class BasePage {
  readonly header: Locator;
  readonly loginButton: Locator;
  readonly contactButton: Locator;
  readonly testSiteBar: Locator;

  constructor(readonly page: Page) {
    this.header = page.locator("header").first();
    this.loginButton = page.locator("#member-nav-btn");
    this.contactButton = page.locator("#contact-nav-btn");
    this.testSiteBar = page.getByText("TEST SITE", { exact: false }).first();
  }

  async open(path = "/") {
    await this.page.goto(path);
    await this.page.waitForLoadState("domcontentloaded");
  }

  /** "EN" or "日本語", as written on the switch. */
  async switchLanguage(label: string) {
    await this.page.locator("#language-switcher").getByRole("button", { name: label, exact: true }).click();
  }

  async htmlLang() {
    return this.page.locator("html").getAttribute("lang");
  }

  /** The visible page heading (h1). */
  visibleHeading() {
    return this.page.locator("h1:visible").first();
  }

  footerLink(name: string) {
    return this.page.locator("footer").getByRole("link", { name, exact: true });
  }

  async expectOnPath(path: string) {
    await expect(this.page).toHaveURL((url) => url.pathname === path);
  }
}
