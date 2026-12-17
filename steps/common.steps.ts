import { expect } from "@playwright/test";
import { Given, When, Then } from "../support/fixtures";

Given("I am a visitor who is not logged in", async ({ page }) => {
  // A fresh browser context has no saved login; nothing to do but say so.
  await expect(page).toBeTruthy();
});

Given("I open the {string} page", async ({ homePage }, path: string) => {
  await homePage.open(path);
});

When("I switch the language to {string}", async ({ homePage }, label: string) => {
  await homePage.switchLanguage(label);
});

When("I reload the page", async ({ page }) => {
  await page.reload();
});

Then("the page heading reads {string}", async ({ homePage }, text: string) => {
  await expect(homePage.visibleHeading()).toHaveText(text, { useInnerText: true });
});

Then("the page language is {string}", async ({ homePage }, lang: string) => {
  await expect.poll(() => homePage.htmlLang()).toBe(lang);
});

Then("the page has no script errors", async ({ page, pageErrors }) => {
  await page.waitForLoadState("load");
  expect(pageErrors, `Uncaught errors:\n${pageErrors.join("\n")}`).toEqual([]);
});

Then("I am on {string}", async ({ homePage }, path: string) => {
  await homePage.expectOnPath(path);
});
