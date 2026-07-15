# 07 — DevOps & Deployment

## Repo & folder structure

```
bale-lembur/
├── docs/prd/            # this PRD
├── public/images/       # local assets (renders, real photos, siteplan)
├── src/
│   ├── app/             # App Router pages + api/lead
│   ├── components/      # layout, sections, lead, gallery, faq, ui
│   ├── config/          # single source of truth (site, pricing, units, ...)
│   ├── lib/             # utils, format, api-response, supabase, analytics, validations
│   └── types/           # content types
├── supabase/migrations/ # SQL migrations (leads)
├── qa/                  # pytest black-box suite
├── e2e/                 # Playwright
├── biome.json
├── next.config.ts
└── .env.example
```

## Environment management

- Local: `.env.local` (gitignored). Prod: Vercel Project Environment Variables.
- Keys (names only) are documented in `02-data-model.md` and `.env.example`.
- **Secret rotation:** the base repo (`pertiwi-land-clone`) committed live Supabase credentials to `.env`. If any Supabase project or key is reused, rotate it first. Never reuse the exposed values.

## Deployment (Vercel)

- Build: `next build` (Turbopack default in Next 16).
- Framework preset: Next.js. Node 22.
- Preview deploys per branch/PR; production on the default branch.
- Domain: `balelembur.com`. **TODO(owner):** DNS/domain provisioning.

## Analytics wiring

- GTM and Meta Pixel injected via `next/script` in the root layout, gated on `NEXT_PUBLIC_GTM_ID` / `NEXT_PUBLIC_META_PIXEL_ID`. When unset (local/dev), no scripts render and `analytics.ts` is a no-op.
- Events: `wa_click`, `form_submit`, `scroll_75` (GTM) and `Lead` (Pixel).

## CI (recommended)

Pre-merge gate:
1. `biome check` (lint + format).
2. `tsc --noEmit` (typecheck).
3. `npx tsx src/config/config.check.ts` (config integrity).
4. `qa/run.sh smoke` + `qa/run.sh read` against a preview URL.
5. `npx playwright test` on the lead flow.

Keep CI proportional to a microsite — these five steps are the whole gate.

## Anti-over-engineering

No Docker, no Kubernetes, no custom server. Vercel + Supabase is the entire stack. Do not add infra the microsite does not need.
