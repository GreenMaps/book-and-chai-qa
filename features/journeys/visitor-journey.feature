@journey
Feature: Visitor journey
  End-to-end paths that follow a visitor across several screens.

  @regression
  Scenario: E2E-001 A visitor browses the shelf, tries to request a book, and is sent to log in
    Given I am a visitor who is not logged in
    And I open the homepage
    Then I see the headline "Share English books across Japan."
    When I open the Bookshelf
    Then the page heading reads "Community Bookshelf"
    Given the shelf has at least one book
    Then the Request buttons are locked
    When I tap Request on the first available book
    Then I see "Please Log in to request this book."
    When I tap "Log in" in that message
    Then the Log in window opens with the title "Log in to My page"
    When I log in with email "bookandchai.circle+e2e-journey@gmail.com" and password "not-the-password-123"
    Then I see the login error "That email and password don't match. Try again, or use Forgot password."
    And I am still logged out
