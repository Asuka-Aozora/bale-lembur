# 05 — Implementation Tracker

Phased build mapped to the implementation plan. Go-Live target: **TODO(owner)**. Status updated as tasks land.

| Task | Deliverable | QA test file | Status |
|------|-------------|--------------|--------|
| 1 | Scaffold Next 16 + PRD docs | `qa/smoke/test_health.py` | in progress |
| 2 | Design tokens, fonts, layout shell | — | pending |
| 3 | Content config layer + self-check | `config.check.ts` | pending |
| 4 | Shared libs + shadcn primitives | — | pending |
| 5 | Layout components + WhatsApp CTAs | `e2e/mobile-cta.spec.ts` | pending |
| 6 | `leads` table + `/api/lead` route | `qa/modules/lead/test_lead.py` | pending |
| 7 | Lead form (wa.me + Supabase log) | `e2e/lead-flow.spec.ts` | pending |
| 8 | Reusable content sections | — | pending |
| 9 | Homepage + content pages | `qa/modules/pages/test_pages.py` | pending |
| 10 | Detail/location/gallery/faq/contact/privacy | `qa/modules/pages/test_pages.py` | pending |
| 11 | Assets, SEO infra, analytics | `qa/modules/pages/test_pages.py` | pending |
| 12 | pytest black-box suite | (this) | pending |
| 13 | Playwright E2E | (this) | pending |
| 14 | Deployment prep + docs finalize | — | pending |

## Per-phase notes

- **Interfaces** for each task are specified in the implementation plan (`docs/superpowers/plans` / the approved plan file). Each task ends with an independently testable deliverable and a commit.
- **Pitfalls** carried from the base repo are tracked in `09-pitfalls.md`; check them before starting the corresponding task.
- **Blockers:** owner confirmations in `README.md` block final go-live copy but not the build (placeholders keep everything compiling).

Update the Status column and the QA test counts as each task completes (Task 14 finalizes this table).
