# 06 — Performance & Scalability

The site is content-static with a single dynamic endpoint. Performance strategy is therefore mostly about assets and rendering mode.

## Core Web Vitals targets (mobile, 4G)

| Metric | Target |
|--------|--------|
| LCP | < 2.5 s |
| CLS | < 0.1 |
| INP | < 200 ms |

Mobile is the primary target (80% of traffic).

## Image strategy

- All images local in `public/images/`, served via `next/image` (optimization enabled; AVIF/WebP via `next.config.ts`).
- Hero image uses `priority`; all others lazy-load.
- Every `next/image` sets explicit `sizes` (Next 16 changed image defaults; unset `sizes` hurts responsive selection).
- Source renders are large (2-3 MB PNG). Downscale/convert to reasonable dimensions before placing in `public/` so the optimizer starts from a sane source.
- Reserve width/height (or `fill` + aspect container) to prevent CLS.

## Font strategy

- Spectral + Mulish via `next/font/google` with `display: "swap"` and Latin subset only. Self-hosted by `next/font` (no render-blocking external request).
- Limit weights to those actually used (e.g. Spectral 500/600, Mulish 400/600/700).

## Rendering & caching

- All content pages are statically generated (pure config, no request-time data). `/tipe/[slug]` uses `generateStaticParams` for `45` and `60`.
- No ISR needed; a redeploy publishes content changes (config edits).
- The only server work is `POST /api/lead`.

## `/api/lead` protection

- Input validation (zod) + honeypot short-circuit.
- Basic rate limiting to blunt spam (per-IP token bucket or a lightweight check). **Note:** if deployed on Vercel, prefer platform/WAF rate limiting or a small in-route guard; do not build heavy infra for a microsite.
- The route is the only path that touches Supabase, so DB load scales with genuine submissions only.

## Scalability

- Static pages serve from CDN/edge; effectively unlimited read scale.
- Supabase is touched only on form submit — write volume is tiny (leads), well within free/low tiers.
- No background jobs, no queues, no multi-service coordination. Intentionally minimal.
