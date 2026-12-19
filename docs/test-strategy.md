# Test Strategy — Swag Labs Launch Readiness (Max 2 Pages)

> **Instructions:** Write this strategy in your own words, treating Swag Labs as a real product preparing for launch. Keep total length within ~2 pages.

## 1. Main Product Risks
- <!-- TODO: Rank top launch risks (e.g., checkout/pricing accuracy, auth/lockout, cart persistence, cross-browser layout, API contract failures) -->

## 2. Automation vs. Manual Scope
- **Automate:** <!-- TODO: Explain what belongs in Playwright UI/API automation and why -->
- **Keep Manual / Exploratory:** <!-- TODO: Explain what stays manual (visual polish, UX edge cases, exploratory charters) -->

## 3. Test Levels & Coverage Split
- **Unit / Component (dev-owned):**
- **API / Contract (Playwright API):**
- **End-to-End UI (Playwright across Chromium & Firefox):**
- **Exploratory:**

## 4. Test Data Strategy
- <!-- TODO: How UI users/products and isolated per-test API payloads are managed without collisions -->

## 5. Environments
- <!-- TODO: Local vs CI vs Staging/Prod configuration (`src/config/env.ts`) -->

## 6. Release Gate (What Must Pass Before Launch)
- <!-- TODO: Define clear go/no-go criteria (100% @smoke pass, 0 Sev-1/Sev-2 open bugs, full @regression pass on supported browsers, etc.) -->
