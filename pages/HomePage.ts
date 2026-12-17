import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  readonly heroHeading: Locator;
  readonly joinButton: Locator;
  readonly shelfPreview: Locator;
  readonly shelfPreviewBooks: Locator;
  readonly homeContent: Locator;

  constructor(page: Page) {
    super(page);
    this.heroHeading = page.locator("#hero h1");
    this.joinButton = page.locator("#hero").getByRole("button", { name: "Join the Circle" });
    this.shelfPreview = page.locator("#shelf-preview");
    this.shelfPreviewBooks = page.locator("#shelf-preview-books .book-card");
    this.homeContent = page.locator("#home-page");
  }

  async openHome() {
    await this.open("/");
  }
}
