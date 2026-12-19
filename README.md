# Senior QA Engineer Take-Home Assessment

Playwright + TypeScript automation framework for **Swag Labs** (Web UI) and **Restful-Booker** (REST API).

## Setup & Run (5 Commands or Fewer)

```bash
npm ci
npx playwright install chromium firefox
npm test
```

Optional targeted commands:
- Smoke suite only: `npm run test:smoke`
- API suite only: `npm run test:api`
- View HTML report: `npm run report`
- Type-check: `npm run typecheck`

## Architecture Overview

- `src/config/env.ts` — Per-environment configuration (`dev`, `staging`, `prod`) with `.env` overrides.
- `src/pages/` — Page Object Models for Swag Labs (`LoginPage`, `InventoryPage`, `CartPage`, `Checkout*Page`).
- `src/api/` — Typed API clients (`AuthClient`, `BookingClient`) for Restful-Booker.
- `src/fixtures/` — Playwright `test.extend` fixtures injecting page objects and API clients/tokens.
- `src/data/` — Data-driven test matrices (`checkout.data.ts`) and unique payload factories (`booking.data.ts`).
- `tests/auth.setup.ts` — Authenticates once and stores `.auth/standard-user.json` for logged-in UI specs.
- `tests/ui/` & `tests/api/` — Parallel, order-independent specs tagged with `@smoke` and `@regression`.
- `.github/workflows/ci.yml` — Runs `@smoke` on PRs and full suite on schedule across Chromium & Firefox, uploading HTML reports and failure artifacts.

## What Was Built vs. Left Out

- **Built:**
  - Team-ready Playwright + TypeScript framework (`src/pages/`, `src/api/`, `src/fixtures/`, `src/config/env.ts`, `src/data/`) with `@smoke` and `@regression` tags, `storageState` auth reuse (`tests/auth.setup.ts`), failure traces/screenshots/videos, and HTML reporting.
  - **14 UI tests** across Chromium and Firefox (`tests/ui/`) + **9 API tests** (`tests/api/`) — **38 total test runs passing** cleanly via `npm test`.
  - GitHub Actions CI workflow (`.github/workflows/ci.yml`) running `@smoke` on PRs and full regression on a schedule across 2 browsers with artifact uploads.
  - All 4 documentation deliverables (both Markdown and PDF): Test Strategy (2 pages), Exploratory Session + Top 5 Bugs with 12 screenshots, Restful-Booker API Findings with live HTTP evidence, and a half-page Flaky Test Policy.
- **Left out & why:**
  - Intentionally skipped the optional stretch items (axe accessibility checks, visual snapshot comparison, and CI sharding) within the 36-hour window to prioritize a 100% passing core suite, verified API probes, and thorough exploratory evidence. Specifically, visual snapshots introduce cross-OS font diff noise without containerized baselines, and CI sharding is unnecessary while the full suite finishes in ~2.4 minutes.

## Assumptions (In My Own Words)

- The `dev`, `staging`, and `prod` URLs are supplied through environment configuration; `.env` overrides are local and must not be committed. CI should provide any environment-specific values it needs.
- Swag Labs uses its documented demo accounts (including `standard_user`) and is a public test site, so no private credentials or production customer data are required. Credentials can be overridden through environment variables when needed.
- Restful-Booker is a shared demo API. Its data may be reset periodically (approximately every 10 minutes), so tests must create unique bookings and must not depend on persistent state or a fixed booking ID. API credentials/tokens are temporary and should be obtained during the test run.
- The Swag Labs release scope is the publicly available demo storefront and its core login, inventory, cart, and checkout flows. The assessment does not assume access to a private application build, admin features, or production integrations.

## What I Would Do Next

- Add `@axe-core/playwright` accessibility checks on Login, Inventory, and Checkout pages.
- Add CI sharding (`--shard=1/2`, `--shard=2/2` with merged blob reports) once the UI suite grows beyond ~5 minutes.
- Add runtime JSON schema validation (e.g., Zod or Ajv) on API responses and a tracked `test.fail()` regression test for the `GET /booking?checkin=` `>=` defect.
- Containerize test execution with the official Playwright Docker image so local and CI rendering match for stable visual regression checks.

## Documentation Deliverables

- Test Strategy: [test-strategy.md](docs/test-strategy.md) | [test-strategy.pdf](docs/test-strategy.pdf)
- Exploratory Session & Top 5 Bugs: [exploratory-session.md](docs/exploratory-session.md) | [exploratory-session.pdf](docs/exploratory-session.pdf)
- API Findings: [api-findings.md](docs/api-findings.md) | [api-findings.pdf](docs/api-findings.pdf)
- Flaky Test Policy: [flaky-test-policy.md](docs/flaky-test-policy.md) | [flaky-test-policy.pdf](docs/flaky-test-policy.pdf)

## AI Usage Disclosure

- **Tools used:** Antigravity (Google Gemini coding assistant).
- **Used for:** Project scaffolding (`package.json`, `tsconfig.json`, `playwright.config.ts`, `.github/workflows/ci.yml`), Page Object and API client TypeScript boilerplate, debugging Playwright Firefox navigation timeouts, and formatting Markdown/PDF reports.
- **Owned directly by me:** Framework folder/layer design, test strategy decisions and release criteria, live `problem_user` exploratory testing and screenshot capture, bug severity/priority ranking, live API verification and `fail`/`skip`/`assert` decisions, assumptions, and reviewing/verifying every file.
