---
name: nuvcircle-test-cases
description: Write and add manual/functional test cases to NuvCircle Test Case Management (testcase.nuvcircle.com) for Book & Chai or any NuvCircle product. Use when the user asks to write, create, add, design, review or update test cases, test scenarios or a test suite in NuvCircle, or to cover a feature or flow with test cases (e.g. "write test cases for the change email flow").
---

# NuvCircle test case creation

Follow this to write test cases and add them with the Nuvcircle MCP tools
(`mcp__claude_ai_Nuvcircle_MCP__*`). Load the tools in one ToolSearch call:
`select:mcp__claude_ai_Nuvcircle_MCP__list_projects,mcp__claude_ai_Nuvcircle_MCP__list_folders,mcp__claude_ai_Nuvcircle_MCP__create_folder,mcp__claude_ai_Nuvcircle_MCP__create_test_cases,mcp__claude_ai_Nuvcircle_MCP__search_test_cases,mcp__claude_ai_Nuvcircle_MCP__get_test_case,mcp__claude_ai_Nuvcircle_MCP__update_test_case`

## Workflow

1. **Find the project.** Call `list_projects`. If the project doesn't exist, stop and ask
   the user to create it in the portal (https://testcase.nuvcircle.com). The tools can't
   create projects.
2. **Understand the feature.** Read what the repo already says about it (`features/`,
   `pages/`, `README.md`), plus any spec the user gave. List the flows, user roles,
   entry points, states and business rules.
3. **Check for duplicates and pick folders.** Call `search_test_cases` with the
   feature's keywords and `list_folders`. Don't add cases that already exist. Tell the
   user which ones do. Map each flow to its `<Area>/<Screen>/<Module>` folder
   (see Folder layout).
4. **Surface assumptions.** If a rule is unknown (link expiry, whether a password is
   re-asked, session behaviour), still write the case. Phrase the expected result as
   "per spec", put the open question in `notes`, and list these questions for the user
   at the end.
5. **Design the cases** using the conventions below.
6. **Create them in batches of at most 15 cases** per `create_test_cases` call. Larger
   batches hit a server subrequest limit and stop partway. If a call stops partway, add
   only the cases that are missing.
7. **Verify** with `list_folders` or `search_test_cases` that the counts match.
8. **Report** the new IDs and titles grouped by folder, the open assumptions, and the
   portal link.

## Folder layout (screen-based)

Cases go in `<Area>/<Screen>/<Module>`:

- **Area** is who uses the screen: `Member` for the member-facing site (including
  logged-out visitor pages) or `Admin` for the admin panel.
- **Screen** is the page or admin section where the behaviour happens, using the
  folder names that already exist in the project, e.g. `Member/Settings`,
  `Member/Bookshelf`, `Member/My page`, `Admin/Members`, `Admin/Books`.
- **Module** is the feature or flow on that screen, e.g. `Change email`.

The portal works out each case's Screen and Module from its folder, e.g.
`Member/Settings/Change email` gives Screen "Settings" and Module "Change email". Getting
the folder right is what fills those fields in.

Rules:
- Run `list_folders` first and reuse the existing Area and Screen folders. Don't invent
  a new top-level folder or a near-duplicate screen name. Only create a new Screen
  folder if the screen really doesn't exist yet, and say so in the report.
- If one feature is reached from more than one screen, file each case under the
  screen where its steps happen. For example, member-initiated change email goes under
  `Member/Settings/Change email` and admin-initiated change email goes under
  `Admin/Members/Change email`. Use the same Module name in both, so the feature
  can be found across areas, and tag both sides with the same feature tag.
- Don't name folders after a ticket or project key (e.g. `BC-ChangeEmail`). If
  the user asks for such a folder, point out the screen-based layout and suggest the
  matching path. Use their folder only if they still want it.
- If it's unclear which screen a case belongs to, pick the screen where its first
  visible step happens.

## Test data: no made-up member emails

Never write a concrete email address (real-looking or invented) into a test case.
That includes `name@example.com`, `bookandchai.circle+anything@gmail.com` and
any other address. Describe test data **by its role and state** instead:

| Instead of | Write |
|---|---|
| `member1@gmail.com` | "the member's registered email" |
| `new-address@gmail.com` | "a valid email address not registered to any account" |
| `other@gmail.com` | "an email address already registered to another member" |
| `admin@...` | "an admin account" |

- Preconditions describe the accounts needed by role: "Logged in as a member
  (Member A). Member B exists with a different registered email."
- Invalid-input cases may list **format patterns** such as empty, missing `@`, missing
  domain, or containing a space. These are input classes, not addresses.
- Testers pick the real values when they run the case.

This rule is for NuvCircle test cases only. Automated Playwright feature files in this
repo keep using their own Gmail plus-tag addresses.

## Fields

| Field | Convention |
|---|---|
| `title` | Says the behaviour being checked, as one sentence: "Member can …", "Admin cannot …", "X is rejected when …". Max 200 chars. Don't start it with "Verify" or "Test". |
| `folder` | Follow the screen-based layout below (`<Area>/<Screen>/<Module>`). |
| `preconditions` | The state before step 1: role, login state, data that must exist. No steps. |
| `steps` | Short imperative actions. Give each step its own `expected` wherever something visible happens. |
| `expected` | Something you can observe: a message, a page, a field value, an email received. Never "works correctly". |
| `type` | Functional for happy paths, Negative for invalid input, refused actions and failure states, Security for access control, tokens and notices, UI for layout or content only, Regression for "existing behaviour still holds", Smoke for a few critical-path cases. |
| `priority` | Critical: the core flow or a data or security loss. High: important rules and main negative paths. Medium: secondary validation. Low: edge cases and cosmetic issues. |
| `status` | Draft, unless the user says the cases are reviewed (then Ready). |
| `automation` | "To automate" if the case can be run in Playwright without manual help. "Manual" if it needs an admin back office, time travel, a third party, or judgement. |
| `tags` | Feature slug plus role or area, e.g. `change-email`, `member`, `admin`, `verification`. |
| `notes` | Open questions, assumptions, dependencies and data setup hints. |

## Test design best practices

**Scope and structure**
- One behaviour per case. If a title needs "and", split it, unless the "and" is
  the behaviour itself (e.g. the old login fails *and* the new one works after a change).
- Each case is independent. It sets up its own state through its preconditions and
  doesn't rely on another case having run first.
- Keep cases short: usually 2–6 steps. Long cases hide what failed.
- Write for a tester who is new to the product. Use the labels that appear in the UI,
  in quotes, e.g. Click "Change email".

**Coverage: go through each of these for every feature**
1. **Happy path**, for each entry point and each role. A member-initiated flow and an
   admin-initiated flow are separate paths.
2. **Validation.** Use equivalence classes (one representative per class of invalid
   input) and boundary values (min/max length, empty, just over the limit, letter case,
   leading or trailing spaces).
3. **Business rules.** Uniqueness, the same value as now, limits and ordering.
4. **State and lifecycle.** Pending, completed, expired, reused and superseded, e.g.
   tokens, links, requests.
5. **Access control.** Logged out, the wrong role, and someone else's resource reached
   through a direct URL or API.
6. **Side effects.** Notifications sent (and not sent), audit or log entries,
   sessions, related data left untouched.
7. **Regression.** Existing data and neighbouring features still work afterwards,
   e.g. login, profile, bookshelf.
8. **Cross-cutting**, only where relevant: language versions, mobile layout,
   accessibility, double submit and the back button.

**Expected results**
- Make them observable and specific: the exact message text when it's known, or else
  what kind of message it is ("validation error under the email field").
- In negative cases, say what must *not* happen as well: "no email sent; email unchanged".
- For security cases, check that nothing leaks, e.g. a notice doesn't reveal the new
  address, and errors don't confirm whether an account exists, per spec.

**Hygiene**
- Before writing, search for existing cases. Update a case instead of making a
  near-duplicate.
- Don't delete cases to retire them. Set status Deprecated instead, and only delete
  when the user asks and confirms the exact IDs.
- Only call a rule "per spec" when it is actually unknown. Note the question in
  `notes` and list it in the final report.
