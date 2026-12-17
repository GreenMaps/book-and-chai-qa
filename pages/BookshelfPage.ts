import type { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class BookshelfPage extends BasePage {
  readonly title: Locator;
  readonly cards: Locator;
  readonly search: Locator;
  readonly statusFilter: Locator;
  readonly emptyState: Locator;
  readonly resetFilters: Locator;

  constructor(page: Page) {
    super(page);
    this.title = page.locator("#catalog-title");
    this.cards = page.locator("#books-list [data-book-card]");
    this.search = page.locator("#search-input");
    this.statusFilter = page.locator("#status-filter");
    this.emptyState = page.locator("#empty-state");
    this.resetFilters = this.emptyState.getByRole("button");
  }

  async openShelf() {
    await this.open("/bookshelf");
  }

  /** "All", "Pass along" or "Lend". */
  tierFilter(name: string) {
    return this.page.locator(`#catalog .tier-btn`).filter({ hasText: name }).first();
  }

  /** The first card that offers "Request →" (an Available book). */
  firstRequestButton() {
    return this.page.locator('#books-list [data-book-action="request"]').first();
  }
}
