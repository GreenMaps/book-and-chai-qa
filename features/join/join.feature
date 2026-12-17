@join
Feature: Join the Circle
  A visitor joins with name, email, phone, password and city.
  The checks below stop in the browser, so nothing is saved and no email is sent.

  Background:
    Given I am a visitor who is not logged in
    And I open the homepage
    When I open Join the Circle from the hero

  @smoke @prod-safe
  Scenario: JOIN-001 The Join window opens from the hero
    Then the Join window opens with the title "Join the Circle"

  @regression @prod-safe
  Scenario: JOIN-002 The two passwords must match
    When I fill in the Join form with:
      | Name             | QA Visitor                            |
      | Email            | bookandchai.circle+e2e-join@gmail.com |
      | Phone            | 090-0000-0000                         |
      | Password         | chai-and-books-1                      |
      | Confirm password | chai-and-books-2                      |
      | City             | Yokohama                              |
    And I send the Join form
    Then I see the Join error "The two passwords don't match."
    And no Member ID is issued

  @regression @prod-safe
  Scenario: JOIN-003 The email address must look like an email
    When I fill in the Join form with:
      | Name             | QA Visitor        |
      | Email            | not-an-email@     |
      | Phone            | 090-0000-0000     |
      | Password         | chai-and-books-1  |
      | Confirm password | chai-and-books-1  |
      | City             | Yokohama          |
    And I send the Join form
    Then no Member ID is issued
