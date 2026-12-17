import { expect } from "@playwright/test";
import { When, Then } from "../support/fixtures";

When("I follow the footer link {string}", async ({ homePage }, name: string) => {
  await homePage.footerLink(name).click();
});

Then("the homepage content is hidden", async ({ homePage }) => {
  await expect(homePage.page.locator("#home-page")).toBeHidden();
});
