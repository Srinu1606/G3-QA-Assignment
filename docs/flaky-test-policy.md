# Flaky Test Policy (Max 0.5 Page)

> **Instructions:** Keep this concise (~half a page) and tailored to how your 4-person QA/engineering team detects, quarantines, and fixes unstable tests.

## 1. Detection
- <!-- TODO: How CI retries (2x in CI vs 0 locally), HTML report "flaky" classification, and failure traces identify unstable tests -->

## 2. Quarantine
- <!-- TODO: Criteria for tagging `@quarantine` / moving out of the PR `@smoke` gate with an owner + ticket SLA so PRs stay unblocked without hiding risk -->

## 3. Root-Cause & Fix
- <!-- TODO: Checklist for fixing (eliminating hard waits, isolating test data, waiting on web-first assertions/network states) and proving stability before un-quarantining -->
