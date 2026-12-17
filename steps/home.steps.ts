import { expect } from "@playwright/test";
import { Given, Then } from "../support/fixtures";

Given("I open the homepage", async ({ homePage }) => {
  await homePage.openHome();
});

Then("I see the headline {string}", async ({ homePage }, text: string) => {
  // The headline may wrap with a <br> (the Japanese one does): compare it as one line.
  await expect
    .poll(async () => (await homePage.heroHeading.innerText()).replace(/\n/g, ""))
    .toBe(text);
});

Then("I see the {string} button", async ({ page }, name: string) => {
  await expect(page.getByRole("button", { name, exact: true }).first()).toBeVisible();
});

Then("the shelf preview shows at most {int} books", async ({ homePage }, max: number) => {
  // The preview fills in from the live database (an empty shelf hides it), so
  // wait for it briefly, then count. Never wait for "networkidle": Firestore
  // keeps a connection open, so the network is never idle.
  await homePage.shelfPreview.waitFor({ state: "visible", timeout: 10_000 }).catch(() => {});
  expect(await homePage.shelfPreviewBooks.count()).toBeLessThanOrEqual(max);
});

Then("the site is marked for its environment", async ({ homePage, page, site }) => {
  if (site.isTestSite) {
    await expect(page).toHaveTitle(/^\[TEST\]/);
    await expect(homePage.testSiteBar).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  } else {
    await expect(page).not.toHaveTitle(/\[TEST\]/);
    await expect(page.getByText("TEST SITE")).toHaveCount(0);
  }
});
