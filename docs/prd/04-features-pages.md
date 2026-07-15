# 04 — Features & Pages (FE spec)

All copy in Bahasa Indonesia. Every page exposes exactly one WhatsApp path per viewport (desktop float / mobile sticky bar from the layout, plus in-page CTAs that never compete).

## Routes

| Route | Purpose | Data source | Rendering |
|-------|---------|-------------|-----------|
| `/` | Full pitch + primary conversion | config | static |
| `/tentang` | Brand story, meaning, Warung Kopi | config | static |
| `/tipe/45` | Tipe 45 detail | `units` (slug 45) | static (generateStaticParams) |
| `/tipe/60` | Tipe 60 detail | `units` (slug 60) | static |
| `/harga` | Prices + promo + free kitchen set + 8-step | `pricing`, `units` | static |
| `/lokasi` | Map, drive times, POIs, survey CTA | `location` | static |
| `/galeri` | Image grid + modal | local images | static |
| `/progress` | Real land photos as proof | local images | static |
| `/faq` | Accordion, 6 categories | `faq` | static |
| `/kontak` | Lead form + WA + address | config | static |
| `/privacy` | Privacy policy (required for Meta Ads) | static copy | static |

## Homepage sections (in blueprint order)

1. **Hero** — full-bleed golden-hour image, green gradient overlay, H1 + sub + 2 CTAs (Lihat Tipe / Chat WhatsApp) + trust chips.
2. **Trust bar** — SHM · Tanpa Riba · Unit Terbatas · Booking Rp2jt.
3. **Selling points** — 3 cards: Tanpa Riba, Sejuk & Tenang, Legalitas Jelas.
4. **Tentang singkat** — meaning of Bale Lembur + Warung Kopi hook.
5. **Tipe rumah** — 2 unit cards (45 & 60) with strikethrough -> promo price.
6. **Keunggulan** — 6 facility icons.
7. **Lokasi preview** — map + a few drive times + survey CTA.
8. **Progress + skema** — 8-step buying scheme.
9. **Testimoni** — honest placeholder (no fabrication).
10. **FAQ** — top 6 questions.
11. **Final CTA** — dark green section, WA button + mini lead form.
12. **Footer** — provided by the root layout.

## Lead form spec

- Fields (visible): `nama` (text), `whatsapp` (tel), `tipe` (select: 45 / 60 / Belum tahu), `rencana` (select: Ditinggali / Investasi / Lihat-lihat).
- Hidden honeypot field `website` (bots fill it; humans never see it).
- Validation via `leadSchema` (zod). Client-side with react-hook-form; server re-validates in `/api/lead`.
- On valid submit: POST `/api/lead` (non-blocking), fire `form_submit` + Meta `Lead`, then open `wa.me` with a context-aware prefilled message.
- Rendered in multiple contexts (`hero`, `final`, `tipe-45`, `tipe-60`, `kontak`); `context` drives the prefill text.

## Component inventory

- Layout: `navbar`, `footer`, `whatsapp-float` (desktop), `whatsapp-sticky-bar` (mobile).
- Sections: `hero`, `trust-bar`, `selling-points`, `about-brief`, `unit-cards`, `facilities-grid`, `location-preview`, `buying-steps`, `final-cta`.
- Lead: `lead-form`.
- Gallery: `gallery-grid`, `gallery-modal`.
- FAQ: `faq-accordion`.
- UI primitives (shadcn): button, input, label, textarea, card, dialog, form, select, badge.

## SEO

Each page exports `metadata` with a unique `title` and `description`. Root layout sets `metadataBase`, default OG image (`/og-image.jpg`), and site-wide title template. `sitemap.ts` and `robots.ts` cover all 11 routes.
