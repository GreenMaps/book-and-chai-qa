@home
Feature: Homepage
  As a visitor
  I want to see what Book & Chai is
  So that I can decide to join the circle

  Background:
    Given I am a visitor who is not logged in
    And I open the homepage

  @smoke @prod-safe
  Scenario: HOME-001 The homepage loads without errors
    Then I see the headline "Share English books across Japan."
    And I see the "Join the Circle" button
    And the page has no script errors

  @smoke @prod-safe
  Scenario: HOME-002 The shelf preview shows at most three books
    Then the shelf preview shows at most 3 books

  @smoke @prod-safe
  Scenario: ENV-001 The site is marked for its environment
    # Test site: [TEST] title, TEST SITE bar, hidden from search engines.
    # Production: none of those.
    Then the site is marked for its environment
