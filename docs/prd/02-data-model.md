# 02 — Data Model

The microsite has almost no dynamic data. Property content lives in typed config files (compile-time). The only runtime persistence is the lead log.

## Supabase `leads` table

| Column | Type | Notes |
|--------|------|-------|
| `id` | `uuid` | PK, `default gen_random_uuid()` |
| `nama` | `text` | not null |
| `whatsapp` | `text` | not null, digits/`+` only |
| `tipe` | `text` | `45` \| `60` \| `belum_tahu` |
| `rencana` | `text` | `ditinggali` \| `investasi` \| `lihat_lihat` |
| `status` | `text` | `default 'new'` |
| `created_at` | `timestamptz` | `default now()` |

### RLS policy

- RLS **enabled** on `leads`.
- Anon role: `INSERT` allowed, no `SELECT`. The public site can create a lead but can never read the lead list.
- The lead API route inserts using the **service-role** key server-side (so the insert works even under strict RLS and is never exposed to the browser). The anon-insert policy is a defense-in-depth fallback and documents intent.

Migration: `supabase/migrations/0001_leads.sql`.

## Environment keys (names only)

| Key | Scope | Purpose |
|-----|-------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Anon key for any public read (none currently) |
| `SUPABASE_SERVICE_ROLE_KEY` | server | Service role; imported ONLY by the lead route |
| `NEXT_PUBLIC_WA` | public | WhatsApp sales number, format `628xxxxxxxxxx` |
| `NEXT_PUBLIC_SITE_URL` | public | Canonical site URL for metadata/OG |
| `NEXT_PUBLIC_GTM_ID` | public | Google Tag Manager container (optional) |
| `NEXT_PUBLIC_META_PIXEL_ID` | public | Meta Pixel id (optional) |

No values are ever committed. `.env.example` lists keys only.

## Config data contracts

Defined in `src/types/content.ts`, populated in `src/config/*`:

```ts
type LeadTipe = "45" | "60" | "belum_tahu";
type LeadRencana = "ditinggali" | "investasi" | "lihat_lihat";

interface PricePair { strikethrough: number; promo: number; } // in rupiah

interface UnitType {
  slug: "45" | "60";
  name: string;        // e.g. "Tipe 45/75"
  tagline: string;     // e.g. "Awal yang Hangat"
  landSize: number;    // m2 (LT)
  buildingSize: number;// m2 (LB)
  floors: number;
  bedrooms: number;
  bathrooms: number;
  buildSpec: string[]; // spec lines
  freeKitchenSet: boolean;
  images: string[];    // public/ paths
  priceKey: "45" | "60";
}

interface Facility { icon: string; label: string; } // icon = lucide name
interface POI { name: string; minutes: number; }
interface FaqItem { q: string; a: string; todo?: boolean; }
interface FaqCategory { category: string; items: FaqItem[]; }

interface LocationConfig {
  address: string;
  mapEmbedUrl: string; // TODO(owner)
  driveTimes: { label: string; minutes: number }[];
  pois: POI[];
}
```

Config modules:
- `src/config/site.ts` — `siteConfig` (name, tagline, waNumber, siteUrl, socials).
- `src/config/pricing.ts` — `pricing: Record<"45"|"60", PricePair>`.
- `src/config/units.ts` — `units: UnitType[]`.
- `src/config/facilities.ts` — `facilities: Facility[]` (exactly 6).
- `src/config/location.ts` — `location: LocationConfig`.
- `src/config/faq.ts` — `faq: FaqCategory[]` (6 categories).
- `src/config/wa.ts` — `waMessage(context, values?)`, `waLink(phone, message)`.

Integrity is enforced by `src/config/config.check.ts` (runnable assert-based self-check).
