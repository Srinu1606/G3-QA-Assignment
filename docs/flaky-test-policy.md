# Flaky Test Policy

**Goal:** Keep PR `@smoke` feedback trustworthy for our 4-person team without ignoring real instability.

## 1. Detect
- **Fail fast locally:** `retries: 0` locally surfaces timing or state leaks during development instead of masking them.
- **Track CI retries:** CI runs with `retries: 2`; Playwright's HTML report automatically classifies any test that fails once and passes on retry as **Flaky**, attaching its failure `trace.zip`, screenshot, and video.
- **Threshold:** Any test marked Flaky in **2+ PR runs within 7 days** (or failing non-deterministically in scheduled regression) is triaged immediately.

## 2. Quarantine
- **Never leave flaky tests blocking PRs or silently skipped:** Within 24 hours, tag the test `@quarantine` (excluded from the PR `@smoke` gate via `--grep-invert @quarantine`, still executed in nightly runs for visibility) and link a tracking ticket with a named owner and **3-business-day SLA**.
- **Cap quarantine size:** If quarantined tests exceed 5% of the suite, pause new feature test additions and dedicate a sprint block to stabilization.

## 3. Fix & Re-promote
- **Fix root causes via Playwright Trace:** Replace arbitrary sleeps with web-first `expect()` assertions, stabilize `data-test` locators, and isolate test data (unique per-test API records and fresh browser contexts).
- **Exit criteria:** Remove `@quarantine` only after the test passes **`--repeat-each=10` with `retries: 0`** in CI.
