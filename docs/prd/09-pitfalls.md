# 09 — Pitfalls

Numbered log of known traps, seeded from defects observed in the base repo (`pertiwi-land-clone`) plus Next 16 migration hazards. Format: symptom -> cause -> fix.

## P-01 — Async params (Next 16 breaking change)
- **Symptom:** type error or runtime warning accessing `params.slug` directly.
- **Cause:** In Next 16, `params` and `searchParams` are `Promise`s.
- **Fix:** `const { slug } = await params;` in every dynamic page/route. Type as `params: Promise<{ slug: string }>`.

## P-02 — service_role key on public reads (security)
- **Symptom:** public pages use a Supabase client created with `SUPABASE_SERVICE_ROLE_KEY`, bypassing RLS.
- **Cause:** the base repo's `lib/supabase/server.ts` used the service role for everything.
- **Fix:** public reads use `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Keep the service role in a separate server-only module imported ONLY by `/api/lead`.

## P-03 — Hardcoded `http://localhost:3000` fetch
- **Symptom:** admin/data fetch works locally, breaks in prod.
- **Cause:** absolute localhost URL in a fetch.
- **Fix:** the microsite reads content from config (no self-fetch). If any server fetch is ever needed, use a relative path or `NEXT_PUBLIC_SITE_URL`.

## P-04 — Enum / field-name mismatches
- **Symptom:** status or distance fields disagree between type, validation, and DB (base had `available|coming_soon|sold_out` vs `available|ongoing`, and `distance_menit` vs `distance_minutes`).
- **Cause:** types drifted from the schema.
- **Fix:** single source of truth in `src/types/content.ts`; the config self-check asserts consistency. Lead enums (`tipe`, `rencana`) are defined once and reused by zod and the form.

## P-05 — Committed secrets
- **Symptom:** live Supabase URL/keys/password in a committed `.env`.
- **Cause:** base repo committed `.env`.
- **Fix:** `.env.local` gitignored; only `.env.example` (names only) committed. Rotate any reused credential.

## P-06 — next/image without `sizes`
- **Symptom:** oversized images downloaded on mobile; poor LCP.
- **Cause:** Next 16 changed image defaults; missing `sizes` degrades responsive selection.
- **Fix:** set explicit `sizes` on every responsive image; `priority` on the hero only.

## P-07 — Lead insert failure blocking WhatsApp
- **Symptom:** a Supabase hiccup prevents the user from reaching WhatsApp.
- **Cause:** awaiting the insert and treating its failure as fatal.
- **Fix:** the DB insert is fire-and-swallow; WhatsApp opens regardless. WhatsApp is the conversion; the row is only analytics.

## P-08 — Fabricated content
- **Symptom:** invented prices, drive times, legal terms, or testimonials.
- **Cause:** filling gaps to look complete.
- **Fix:** unconfirmed data stays a placeholder with `TODO(owner)`. Never fabricate legal answers or testimonials.

## P-09 — Biome init produced no config on 2.x
- **Symptom:** `biome init` printed lint output instead of writing `biome.json`.
- **Cause:** Biome 2.x behavior differs from expectations.
- **Fix:** `biome.json` is authored explicitly (schema-pinned), adapted from the base repo.

## Pre-QA checklist
- [ ] All dynamic pages `await params`.
- [ ] No `SUPABASE_SERVICE_ROLE_KEY` import outside the lead route.
- [ ] No `localhost` URLs in source.
- [ ] Every `next/image` has `sizes`; hero has `priority`.
- [ ] `.env.local` gitignored; `.env.example` has names only.
- [ ] `config.check.ts` passes.
- [ ] No `TODO(owner)` value presented as confirmed fact in UI copy.
