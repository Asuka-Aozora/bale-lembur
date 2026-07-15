# 05 — Implementation Tracker

Phased build mapped to the implementation plan. Go-Live target: **TODO(owner)**. Status updated as tasks land.

| Task | Deliverable | QA test file | Status |
|------|-------------|--------------|--------|
| 1 | Scaffold Next 16 + PRD docs | `qa/smoke/test_health.py` (1 test) | completed |
| 2 | Design tokens, fonts, layout shell | — | completed |
| 3 | Content config layer + self-check | `config.check.ts` (passed) | completed |
| 4 | Shared libs + shadcn primitives | — | completed |
| 5 | Layout components + WhatsApp CTAs | `e2e/mobile-cta.spec.ts` (2 tests) | completed |
| 6 | `leads` table + `/api/lead` route | `qa/modules/lead/test_lead.py` (4 tests) | completed |
| 7 | Lead form (wa.me + Supabase log) | `e2e/lead-flow.spec.ts` (1 test) | completed |
| 8 | Reusable content sections | — | completed |
| 9 | Homepage + content pages | `qa/modules/pages/test_pages.py` (12 tests) | completed |
| 10 | Detail/location/gallery/faq/contact/privacy | `qa/modules/pages/test_pages.py` | completed |
| 11 | Assets, SEO infra, analytics | `qa/modules/pages/test_pages.py` | completed |
| 12 | pytest black-box suite | (17 tests passed) | completed |
| 13 | Playwright E2E | (4 tests passed) | completed |
| 14 | Deployment prep + docs finalize | — | completed |

## Per-phase notes

- **Interfaces** for each task are specified in the implementation plan (`docs/superpowers/plans` / the approved plan file). Each task ends with an independently testable deliverable and a commit.
- **Pitfalls** carried from the base repo are tracked in `09-pitfalls.md`; check them before starting the corresponding task.
- **Blockers:** owner confirmations in `README.md` block final go-live copy but not the build (placeholders keep everything compiling).

Update the Status column and the QA test counts as each task completes (Task 14 finalizes this table).
