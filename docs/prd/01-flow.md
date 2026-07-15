# 01 — Flow

## Visitor journey

```
Land (ad / organic)
  -> Hero: value proposition + tagline "Tempat Pulang yang Adem"
  -> Scan trust bar (SHM, Tanpa Riba, unit terjual, booking 2jt)
  -> Read selling points (Tanpa Riba, Sejuk & Tenang, Legalitas Jelas)
  -> Compare unit types (45 / 60) + promo price
  -> Check location + facilities
  -> Understand buying scheme (8 steps)
  -> CONVERT: WhatsApp chat OR submit lead form (which also opens WhatsApp)
```

80% of traffic is mobile. The homepage carries roughly 80% of conversions, so it must stand alone as a complete pitch.

## Conversion funnel and tracking events

Each stage fires a tracked event (GTM `dataLayer.push` + Meta Pixel where relevant):

| Stage | Trigger | GTM event | Meta Pixel |
|-------|---------|-----------|-----------|
| Engagement | Scroll past 75% of a page | `scroll_75` | — |
| Intent | Click any WhatsApp CTA | `wa_click` | — |
| Lead | Submit the lead form | `form_submit` | `Lead` |

Events are emitted through `src/lib/analytics.ts`, which is a no-op when GTM/Pixel env vars are unset (so local/dev never pollutes analytics).

## 8-step buying scheme

Displayed as a section on the homepage and `/harga`:

1. Pilih Unit
2. Booking Rp2.000.000
3. PPJB di hadapan Notaris
4. Pembayaran (DP + cicilan langsung ke developer)
5. Pembangunan (indent, estimasi 3 bulan)
6. Pelunasan
7. AJB & Sertifikat (SHM)
8. Serah Terima Kunci

The differentiator: no bank, no riba. Payment is cash keras or cash bertahap (DP then installments direct to developer over the build period). No BI checking.

## Lead lifecycle

```
Visitor submits form
  -> client validates (zod, 4 fields + honeypot)
  -> POST /api/lead  ->  insert row {status: "new"} into Supabase `leads`
  -> analytics: form_submit + Lead
  -> window opens wa.me/<number> with a context-aware prefilled message
```

The Supabase insert is for tracking only; a failed insert must NOT block the WhatsApp handoff (fire-and-swallow). WhatsApp is the real conversion; the DB row is the analytics/backup record. Lead `status` values: `new` (default). Follow-up status changes are out of scope for the microsite (handled manually by the sales team in the Supabase dashboard).
