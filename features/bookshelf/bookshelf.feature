@bookshelf
Feature: Bookshelf
  Visitors can browse the Community Bookshelf; asking for a book needs a login.

  Background:
    Given I am a visitor who is not logged in
    And I open the Bookshelf

  @smoke @prod-safe
  Scenario: SHELF-001 The Bookshelf opens for visitors
    Then the page heading reads "Community Bookshelf"
    And the "All" filter is selected
    And the page has no script errors

  @regression
  Scenario: SHELF-002 Filtering by Pass along shows only Pass Along books
    Given the shelf has at least one book
    When I filter the shelf by "Pass along"
    Then the "Pass along" filter is selected
    And every book shown is a "Pass along" book

  @regression
  Scenario: SHELF-003 A search with no match shows the empty state, and Reset brings the books back
    Given the shelf has at least one book
    When I search the shelf for "zzzz-no-such-book-qa"
    Then no books are shown
    And I see "Reset filters"
    When I tap Reset filters
    Then the shelf shows books again

  @regression
  Scenario: SHELF-004 Request is locked for visitors until they log in
    Given the shelf has at least one book
    Then the Request buttons are locked
    When I tap Request on the first available book
    Then I see "Please Log in to request this book."
    When I tap "Log in" in that message
    Then the Log in window opens with the title "Log in to My page"
