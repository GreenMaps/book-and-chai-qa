import { expect } from "@playwright/test";
import type { DataTable } from "playwright-bdd";
import { When, Then } from "../support/fixtures";

When("I open Join the Circle from the hero", async ({ homePage }) => {
  await homePage.joinButton.click();
});

When("I fill in the Join form with:", async ({ joinModal }, table: DataTable) => {
  const d = table.rowsHash();
  await joinModal.fill({
    name: d["Name"],
    email: d["Email"],
    phone: d["Phone"],
    password: d["Password"],
    confirmPassword: d["Confirm password"],
    city: d["City"]
  });
});

When("I send the Join form", async ({ joinModal }) => {
  await joinModal.submit.click();
});

Then("the Join window opens with the title {string}", async ({ joinModal }, title: string) => {
  await expect(joinModal.root).toBeVisible();
  await expect(joinModal.heading).toHaveText(title);
});

Then("I see the Join error {string}", async ({ joinModal }, text: string) => {
  await expect(joinModal.error).toBeVisible();
  await expect(joinModal.error).toHaveText(text);
});

Then("no Member ID is issued", async ({ joinModal }) => {
  await expect(joinModal.issuedBox).toBeHidden();
});
