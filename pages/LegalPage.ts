import type { Page } from "@playwright/test";
import { BasePage } from "./BasePage";

/** /guidelines, /privacy and /terms: one page each. */
export class LegalPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }
}
