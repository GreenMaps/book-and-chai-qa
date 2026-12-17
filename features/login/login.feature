@login
Feature: Log in & Log out
  Members log in with their email and password, never with a Member ID.

  Background:
    Given I am a visitor who is not logged in
    And I open the homepage

  @smoke @prod-safe
  Scenario: LOGIN-001 Log in asks for email and password only
    When I open Log in from the header
    Then the Log in window opens with the title "Log in to My page"
    And it asks for my email and password
    And it never asks for a Member ID

  @regression
  Scenario: LOGIN-002 A wrong email and password is refused
    When I open Log in from the header
    And I log in with email "bookandchai.circle+e2e-nobody@gmail.com" and password "not-the-password-123"
    Then I see the login error "That email and password don't match. Try again, or use Forgot password."
    And I am still logged out
