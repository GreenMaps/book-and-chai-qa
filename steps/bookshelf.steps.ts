import { expect } from "@playwright/test";
import { Given, When, Then } from "../support/fixtures";

Given("I open the Bookshelf", async ({ bookshelfPage }) => {
  await bookshelfPage.openShelf();
  await expect(bookshelfPage.title).toBeVisible();
});

Given("the shelf has at least one book", async ({ bookshelfPage }) => {
  await expect(bookshelfPage.cards.first()).toBeVisible({ timeout: 15_000 });
});

When("I filter the shelf by {string}", async ({ bookshelfPage }, name: string) => {
  await bookshelfPage.tierFilter(name).click();
});

When("I search the shelf for {string}", async ({ bookshelfPage }, text: string) => {
  await bookshelfPage.search.fill(text);
});

When("I tap Reset filters", async ({ bookshelfPage }) => {
  await bookshelfPage.resetFilters.click();
});

When("I tap Request on the first available book", async ({ bookshelfPage }) => {
  // A locked button is aria-disabled, which Playwright won't click unless forced:
  // a visitor can still tap it, and that tap is what we are testing.
  await bookshelfPage.firstRequestButton().click({ force: true });
});

Then("the Request buttons are locked", async ({ bookshelfPage }) => {
  const button = bookshelfPage.firstRequestButton();
  await expect(button).toHaveAttribute("aria-disabled", "true");
  await expect(button).toHaveClass(/is-locked/);
});

Then("the {string} filter is selected", async ({ bookshelfPage }, name: string) => {
  await expect(bookshelfPage.tierFilter(name)).toHaveAttribute("aria-pressed", "true");
});

Then("every book shown is a {string} book", async ({ bookshelfPage }, tierLabel: string) => {
  const count = await bookshelfPage.cards.count();
  for (let i = 0; i < count; i++) {
    await expect(bookshelfPage.cards.nth(i)).toContainText(tierLabel);
  }
});

Then("I see {string}", async ({ page }, text: string) => {
  await expect(page.getByText(text, { exact: true }).first()).toBeVisible();
});

Then("no books are shown", async ({ bookshelfPage }) => {
  await expect(bookshelfPage.cards).toHaveCount(0);
});

Then("the shelf shows books again", async ({ bookshelfPage }) => {
  await expect(bookshelfPage.cards.first()).toBeVisible();
});

When("I tap {string} in that message", async ({ page }, name: string) => {
  await page.locator("#lock-pop").getByRole("button", { name }).click();
});
