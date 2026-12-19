# Test Strategy — Swag Labs Launch Readiness

**Author:** Srinivas Balivada  
**Scope:** Swag Labs Web Storefront (`https://www.saucedemo.com/`) & Restful-Booker API (`https://restful-booker.herokuapp.com/`)  
**Target Team:** 4-engineer QA / SDET pod using Playwright + TypeScript and GitHub Actions CI

---

## 1. Main Launch Risks
Treating Swag Labs as an e-commerce product preparing for public launch, the highest business and technical risks are:

- **Checkout & Pricing Blockers (Critical / P0):** Input or validation defects preventing order submission (e.g., the `problem_user` Last Name bug overwriting First Name), allowing empty-cart checkouts, or miscalculating item subtotal, tax, and order total.
- **Authentication & Access Control (Critical / P0):** Locked-out accounts (`locked_out_user`) gaining access, valid shoppers blocked, or unauthenticated API writes (`PUT`/`PATCH`/`DELETE`) succeeding.
- **Catalog, Cart & Navigation Integrity (High / P1):** Product links routing to the wrong item or `ITEM NOT FOUND`, placeholder/wrong product photos hurting buyer trust, broken sorting, or unresponsive inline `Remove` actions.
- **Cross-Browser & API Contract Drift (High / P1):** Event/layout regressions between Chromium and Firefox, or backend contract failures (server `500` on missing fields, missed exact-date `?checkin=` search results).

---

## 2. What We Automate vs. Keep Manual

| Scope | Approach & Rationale |
|---|---|
| **Automate (`Playwright` UI + API)** | Deterministic, high-repeatability user journeys and API contracts: `@smoke` PR gate (valid login, `locked_out_user` block, catalog load, add-to-cart, full checkout + totals check, API auth token, CRUD + delete) and `@regression` (A–Z/Z–A/price sorting, cart removal, continue shopping, data-driven checkout form validation, negative API auth/input checks). |
| **Keep Manual / Exploratory** | Visual correctness & product-photo verification (e.g., spotting placeholder dog images without brittle pixel baselines), brand/UX copy checks, external link verification (`About` → 404), new/experimental layouts (`Dynamic Catalog` Slider/Spinner), and ad-hoc usability edge cases via time-boxed exploratory charters before each release. |

---

## 3. Test Levels & Coverage Split
- **Unit / Component (Dev-owned, fast PR feedback):** Price/tax math, sorting comparators, form field validators, and API request schema checks.
- **API / Contract (`tests/api/`, 9 tests):** Auth token generation/rejection, full booking lifecycle (`POST`, `GET`, `PUT`, `PATCH`, `DELETE`), and negative auth/payload tests directly via `APIRequestContext`.
- **End-to-End UI (`tests/ui/`, 14 tests across Chromium & Firefox):** Unauthenticated login/lockout specs plus parallel, order-independent authenticated journeys reusing `storageState` (`.auth/standard-user.json`).
- **Exploratory Testing:** 45-minute charter-based sessions per release candidate targeting high-risk personas (`problem_user`) and edge flows.

---

## 4. Test Data Strategy
- **UI Data Isolation:** Role-based accounts (`standard_user`, `locked_out_user`, `problem_user`) configured via `src/config/env.ts`; `auth.setup.ts` logs in once per run and saves `.auth/standard-user.json` so specs never repeat slow UI logins. Data-driven validation matrices live in `src/data/checkout.data.ts`.
- **API Data Isolation:** Every API test generates unique booking data via `buildUniqueBooking()` (`Date.now()` + random suffix) and cleans up with `DELETE` afterward. Because Restful-Booker resets every ~10 minutes, tests never depend on pre-seeded IDs and run safely in parallel in any order.

---

## 5. Environments & CI Execution
- **Environment Config (`src/config/env.ts`):** Supports `dev`, `staging`, and `prod` targets via `TEST_ENV` and `.env` overrides without touching test code.
- **Local vs. CI:** Local runs use `retries: 0` (to expose flakiness immediately) and `workers: 3`. GitHub Actions (`.github/workflows/ci.yml`) uses `retries: 2` and runs `@smoke` on every PR and the full regression suite on a daily schedule across **Chromium** and **Firefox**, retaining traces, screenshots, videos on failure, and HTML reports as artifacts.

---

## 6. Release Gate (What Must Pass Before Launch)
A release candidate is **Go** only when all of the following pass:
1. **100% pass rate** on `@smoke` and `@regression` suites across Chromium, Firefox, and API (no un-triaged failures).
2. **Zero open Critical (P0) or High (P1) defects** from automated or exploratory testing (e.g., checkout field overwrite, wrong product detail routing, and broken product imagery must be resolved and re-verified).
3. **Exploratory charter sign-off** completed on the release candidate, with Medium/Low (`P2`/`P3`) workarounds documented and accepted by product/engineering.
4. **CI artifacts verified:** Playwright HTML report and failure traces archived cleanly on the release build.
