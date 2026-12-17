@legal
Feature: Community Guidelines, Privacy and Terms of use
  Each rule page has its own address and is linked from the footer.

  @regression @prod-safe
  Scenario Outline: LEGAL-001 "<page>" opens at <path>
    Given I open the "<path>" page
    Then the page heading reads "<page>"
    And the homepage content is hidden

    Examples:
      | page                 | path        |
      | Community Guidelines | /guidelines |
      | Privacy              | /privacy    |
      | Terms of use         | /terms      |

  @regression @prod-safe
  Scenario: LEGAL-002 The footer links to the Privacy page
    Given I open the homepage
    When I follow the footer link "Privacy"
    Then I am on "/privacy"
    And the page heading reads "Privacy"
