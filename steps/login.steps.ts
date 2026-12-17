import { expect } from "@playwright/test";
import { When, Then } from "../support/fixtures";

When("I open Log in from the header", async ({ homePage }) => {
  await homePage.loginButton.click();
});

When("I log in with email {string} and password {string}", async ({ loginModal }, email: string, password: string) => {
  await loginModal.logIn(email, password);
});

Then("the Log in window opens with the title {string}", async ({ loginModal }, title: string) => {
  await expect(loginModal.root).toBeVisible();
  await expect(loginModal.heading).toHaveText(title);
});

Then("it asks for my email and password", async ({ loginModal }) => {
  await expect(loginModal.email).toBeVisible();
  await expect(loginModal.password).toBeVisible();
});

Then("it never asks for a Member ID", async ({ loginModal }) => {
  await expect(loginModal.memberIdField).toHaveCount(0);
});

Then("I see the login error {string}", async ({ loginModal }, text: string) => {
  await expect(loginModal.error).toHaveText(text);
});

Then("I am still logged out", async ({ homePage }) => {
  await expect(homePage.loginButton).toContainText("Log in");
});
