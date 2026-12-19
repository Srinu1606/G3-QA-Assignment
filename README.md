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

- **Built:** <!-- TODO: Summarize what you completed and verified -->
- **Left out & why:** <!-- TODO: State anything omitted (e.g., stretch items or extra edge cases) and your reasoning -->

## Assumptions (In My Own Words)

- <!-- TODO: List assumptions about environments, credentials, Restful-Booker reset window, and Swag Labs release scope -->

## What I Would Do Next

- <!-- TODO: List concrete next improvements if given another sprint -->

## Documentation Deliverables

- [Test Strategy](docs/test-strategy.md)
- [Exploratory Session & Top 5 Bugs](docs/exploratory-session.md)
- [API Findings](docs/api-findings.md)
- [Flaky Test Policy](docs/flaky-test-policy.md)

## AI Usage Disclosure

- **Tools used:** <!-- TODO: Name the AI tool(s) used -->
- **Used for:** <!-- TODO: e.g., project scaffolding, TypeScript/Playwright boilerplate, debugging help -->
- **Owned directly by me:** Test strategy, risk decisions, exploratory session & bug reports, API contradiction analysis, flaky test policy, assumptions/trade-offs, and review/verification of every line of code.
