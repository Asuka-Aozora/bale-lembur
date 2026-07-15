# Bale Lembur — PRD Index

**Product one-liner:** A mobile-first single-property microsite for the Bale Lembur housing cluster whose only job is to generate qualified WhatsApp leads.

**Business goal:** Maximize WhatsApp chats and survey bookings from paid (Meta Ads) and organic traffic. Every design decision serves this single conversion goal.

## Reading order

| # | Doc | Covers |
|---|-----|--------|
| — | `README.md` | This index, constraints, sitemap, open items |
| 01 | `01-flow.md` | Visitor journey, conversion funnel, tracking events, 8-step buying scheme |
| 02 | `02-data-model.md` | Supabase `leads` schema + RLS, env keys, config data contracts |
| 03 | `03-content-config.md` | Full content: unit types, prices, facilities, location, FAQ, brand copy |
| 04 | `04-features-pages.md` | Per-page FE spec (11 routes), homepage sections, lead form spec |
| 05 | `05-implementation.md` | Phase/task tracker mapped to the implementation plan |
| 06 | `06-performance-scalability.md` | Core Web Vitals, image/font strategy, caching, rate limiting |
| 07 | `07-devops-deployment.md` | Repo layout, env management, Vercel deploy, analytics wiring, CI |
| 08 | `08-qa-plan.md` | Two-layer QA: pytest black-box gate + Playwright E2E |
| 09 | `09-pitfalls.md` | Numbered pitfall log seeded from the base repo's known defects |

## Constraints and core principles

- **One conversion path per viewport.** Exactly one route to WhatsApp visible at a time. No competing CTAs.
- **Lead form is 4 fields only:** Nama, Nomor WhatsApp, Tipe, Rencana. No email/gender/address.
- **Config is the single source of truth.** Every price, distance, phone number, and legal clause the site shows comes from `src/config/*`. Nothing hardcoded inline.
- **Unconfirmed data is placeholder + `TODO(owner)`.** The site must build and render with placeholders; never fabricate testimonials or legal terms.
- **Latest stable stack:** Next.js 16, React 19.2, Tailwind v4, TypeScript 5.9, Biome 2.x. Route params are async (`await params`).
- **Brand:** rustic-modern, calm, honest. Fonts Spectral + Mulish. Cream/green/gold palette. No emojis in source, UI, or docs.
- **Language:** all UI copy in Bahasa Indonesia.
- **Security:** public reads use the Supabase anon key; the service-role key is server-only and imported by the lead route alone. `.env.local` is never committed.

## Sitemap

`/` · `/tentang` · `/tipe/45` · `/tipe/60` · `/harga` · `/lokasi` · `/galeri` · `/progress` · `/faq` · `/kontak` · `/privacy`

## Reference assets

- `reference/media/bale-lembur-website-blueprint.html` — the master build spec (primary reference).
- `reference/catalog Bale Lembur.pdf` — 14-page marketing catalog.
- `reference/media/*` — renders, real land photos, siteplan, brand/typography boards.
- Base code patterns: `pertiwi-land-clone/` (live brand "TerasLand").

## Open items awaiting owner confirmation

1. Final prices (catalog 475/675 vs promo poster 425/525) and which strikethrough is legitimate.
2. Is **Type 85** sold? It appears on the siteplan but not in sales collateral. Currently only 45 and 60 are marketed.
3. Legal/process specifics: booking-fee forfeiture, permits/PBG status, who bears AJB/BPHTB, late-build guarantee, penalty/seizure clause, full build-spec table.
4. Exact Google Maps pin and verified drive times.
5. Confirm the WhatsApp sales number (`0811 2222 2882` appears on collateral).
6. Real testimonials (do not fabricate until provided).
