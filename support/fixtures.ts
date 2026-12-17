import { test as base, createBdd } from "playwright-bdd";
import { HomePage } from "../pages/HomePage";
import { BookshelfPage } from "../pages/BookshelfPage";
import { LoginModal } from "../pages/LoginModal";
import { JoinModal } from "../pages/JoinModal";
import { LegalPage } from "../pages/LegalPage";

type Fixtures = {
  homePage: HomePage;
  bookshelfPage: BookshelfPage;
  loginModal: LoginModal;
  joinModal: JoinModal;
  legalPage: LegalPage;
  /** Uncaught script errors on the page during the scenario. */
  pageErrors: string[];
  /** Which site this run is testing. */
  site: { isTestSite: boolean; isProduction: boolean };
};

export const test = base.extend<Fixtures>({
  pageErrors: async ({ page }, use) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await use(errors);
  },
  homePage: async ({ page, pageErrors: _ }, use) => use(new HomePage(page)),
  bookshelfPage: async ({ page }, use) => use(new BookshelfPage(page)),
  loginModal: async ({ page }, use) => use(new LoginModal(page)),
  joinModal: async ({ page }, use) => use(new JoinModal(page)),
  legalPage: async ({ page }, use) => use(new LegalPage(page)),
  site: async ({ baseURL }, use) => {
    const host = new URL(baseURL ?? "https://test.bookandchai.com").hostname;
    const isProduction = host === "bookandchai.com" || host === "www.bookandchai.com";
    await use({ isProduction, isTestSite: !isProduction });
  }
});

export const { Given, When, Then } = createBdd(test);
