@languages
Feature: Languages (English / 日本語)
  As a member who prefers Japanese or English
  I want to switch the site's language
  So that I can read everything in my language

  # On phones the switch shows only the other language, so each scenario
  # starts from English and switches away from it.

  Background:
    Given I am a visitor who is not logged in
    And I open the homepage

  @smoke @prod-safe
  Scenario: I18N-001 Switching to 日本語 changes the page
    When I switch the language to "日本語"
    Then the page language is "ja"
    And I see the headline "英語の本を、日本全国でシェア。"

  @smoke @prod-safe
  Scenario: I18N-002 Switching back to English restores the page
    When I switch the language to "日本語"
    And I switch the language to "EN"
    Then the page language is "en"
    And I see the headline "Share English books across Japan."

  @regression @prod-safe
  Scenario: I18N-003 The language choice is remembered
    When I switch the language to "日本語"
    And I reload the page
    Then the page language is "ja"
