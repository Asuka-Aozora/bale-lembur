# 08 — QA Plan

Two layers. Layer 1 is a language-agnostic black-box HTTP gate (adapted from `reference/qa/`). Layer 2 is a browser E2E on the one flow that matters: lead -> WhatsApp.

## Layer 1 — pytest black-box (`qa/`)

Stack: `pytest`, `httpx`, `python-dotenv`. Pattern reused near-verbatim from `reference/qa/`:
- `lib/clients.py::ServiceClient` — httpx wrapper returning `(status, json|None)`, never raises on 4xx.
- `lib/config.py` — `Settings` from env; `TestTarget {LOCAL, STAGING, PROD}`; `writes_allowed` (PROD never writes; LOCAL always; STAGING only with `ALLOW_WRITE_TESTS=1`).
- `conftest.py::pytest_collection_modifyitems` — write-guard that auto-skips `write`-marked tests unless `writes_allowed`.
- `run.sh` — self-bootstrapping venv + marker subsets.
- `pytest.ini` — markers `smoke, read, write`; `--strict-markers`, `-ra`, `--tb=short`.

Env: single `SITE_BASE_URL`, plus `TEST_TARGET`, `ALLOW_WRITE_TESTS`.

### Test modules

- `smoke/test_health.py` — `/` returns 200; key routes reachable.
- `modules/pages/test_pages.py` (`read`) — each of the 11 routes returns 200, has a `<title>`, and the expected H1/heading text; `/sitemap.xml` 200; no obviously broken internal links.
- `modules/lead/test_lead.py` (`write`, guarded) — POST `/api/lead`: valid payload -> 201 envelope `success:true`; missing field -> 400; honeypot filled -> 200 and no persisted row. Skip-not-fail on PROD.

### Assertions follow the base conventions

- `assert status == expected, body` (body as failure message).
- Envelope checks: `success` boolean, `data` shape.
- Skip-not-fail when preconditions are missing.

## Layer 2 — Playwright E2E (`e2e/`)

- `lead-flow.spec.ts` — fill the 4-field form, submit, assert the app opens `wa.me/<number>?text=` with the expected prefilled message; assert the honeypot input is hidden.
- `mobile-cta.spec.ts` — mobile viewport: sticky WA bar visible and links to `wa.me`; desktop viewport: float visible.
- Projects for mobile + desktop; `baseURL` points at the dev/preview server.

## Pre-deploy gate

Green means deploy:
1. `qa/run.sh smoke` and `qa/run.sh read` pass.
2. Write tests pass on LOCAL/STAGING (never run against PROD inbox).
3. `npx playwright test` passes.
4. `biome check`, `tsc --noEmit`, and `config.check.ts` all clean.
