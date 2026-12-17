# Book & Chai — QA

End-to-end tests for [Book & Chai](https://bookandchai.com), kept apart from the app code
([book-and-chai-web](https://github.com/mpriya-sathyanarayanan/book-and-chai-web)).
Scenarios are written in **Gherkin** so anyone can read them, and run with **Playwright + TypeScript**
through [playwright-bdd](https://vitalets.github.io/playwright-bdd/).

## How it fits together

```
features/   what we test, in plain English (Given / When / Then), one folder per feature
steps/      what each sentence does in the browser (one file per feature)
pages/      page objects: one class per screen or pop-up, holding its locators and actions
support/    fixtures: page objects, environment info, error collection; exports Given/When/Then
scripts/    slack-summary.mjs posts each run to Slack
```

A scenario says *what*; a step says *which screen to use*; a page object knows *how* to click it.
When a screen changes, only its page object changes.

## Run the tests

```bash
npm ci
npx playwright install chromium      # once
npm test                             # every scenario against the test site
npm run test:smoke                   # only @smoke
TARGET=prod npm run test:prod        # production: @prod-safe scenarios only, never writes data
npm run report                       # open the last HTML report
```

| Variable | Meaning |
|---|---|
| `TARGET` | `test` (default, https://test.bookandchai.com), `prod` (https://bookandchai.com, only `@prod-safe`), `local` (http://localhost:4173) |
| `BASE_URL` | Any other address; wins over `TARGET` |
| `CHROMIUM_PATH` | Use a Chromium already on the machine |
| `NO_VIDEO` | Turn off failure videos (when ffmpeg is missing) |

To test an unreleased build: in the app repo run `npm run build:test && npx vite preview`, then `TARGET=local npm test` here.

## Tags

| Tag | Meaning |
|---|---|
| `@smoke` | Fast checks that the site works at all |
| `@regression` | Deeper checks of business rules |
| `@prod-safe` | Reads only: safe on production with real members |
| `@home`, `@login`, `@bookshelf`… | The feature (matches the Notion Features database) |

Every scenario title starts with its test case ID (`SHELF-004`), the same ID as in the test case list.

## Writing a scenario

1. Add or extend a `.feature` file under `features/<feature>/`.
2. Run `npx bddgen`: it lists any sentence that has no step yet.
3. Add the step in `steps/<feature>.steps.ts`, using a page object from `pages/`.
4. Wait on what the user sees (`expect(...).toBeVisible()`), never fixed sleeps or `networkidle` (Firestore keeps a connection open).

## CI

`.github/workflows/e2e.yml` runs:

| When | What |
|---|---|
| The app repo deploys production (its own `qa-e2e.yml` checks out this repo) | Before: every scenario on the test site; production waits for it. After: `@prod-safe` on production |
| Every night 02:00 Japan time | Everything on the test site in Chromium, Pixel 7 and iPhone 15 |
| Push or pull request here | Everything on the test site in Chromium |
| By hand (Actions → E2E → Run workflow) | Your choice of site, tags and browsers |

Each run uploads its HTML report and posts a summary to Slack **#bc-qa-runs**; failures outside
this repo's own pushes also go to **#bc-alerts**.

### Secrets

| Secret | Where | What |
|---|---|---|
| `SLACK_WEBHOOK_QA_RUNS` | this repo and the app repo | Incoming webhook for #bc-qa-runs |
| `SLACK_WEBHOOK_ALERTS` | this repo and the app repo | Incoming webhook for #bc-alerts |
| `QA_REPO_TOKEN` | the app repo | Fine-grained token from GreenMaps with *Contents: read* on this repo only, so the app repo's deploy can check out these tests |
