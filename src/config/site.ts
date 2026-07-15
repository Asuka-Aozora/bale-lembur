/**
 * Site-wide configuration. Single source of truth for branding and contact.
 * Contact/tracking values come from env so they differ per environment.
 */

// TODO(owner): confirm WhatsApp sales number (0811 2222 2882 -> 628112222882).
const DEFAULT_WA = "628112222882";

export const siteConfig = {
  name: "Bale Lembur",
  place: "Padaasih",
  tagline: "Tempat Pulang yang Adem",
  greeting: "Wilujeng Sumping. Pulang ka Lembur.",
  description:
    "Perumahan sejuk di Padaasih, Cisarua, Bandung Barat. Pembelian tanpa bank, tanpa riba. SHM, indent, dengan Bale Lembur Kopi di tengah kawasan.",
  waNumber: process.env.NEXT_PUBLIC_WA ?? DEFAULT_WA,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // TODO(owner): confirm social handles.
  socials: {
    instagram: "https://instagram.com/balelembur",
    facebook: "https://facebook.com/balelembur",
    tiktok: "https://tiktok.com/@balelembur",
  },
} as const;

export type SiteConfig = typeof siteConfig;
