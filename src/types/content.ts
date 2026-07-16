export type LeadTipe = "45" | "60" | "belum_tahu";
export type LeadRencana = "ditinggali" | "investasi" | "lihat_lihat";

export interface PricePair {
  strikethrough: number;
  promo: number;
}

export interface UnitType {
  slug: "45" | "60";
  name: string;
  tagline: string;
  landSize: number;
  buildingSize: number;
  floors: number;
  bedrooms: number;
  bathrooms: number;
  buildSpec: string[];
  freeKitchenSet: boolean;
  images: string[];
  priceKey: "45" | "60";
  /** Marketing badge shown on the unit card (e.g. "Terlaris", "Rooftop"). */
  badge?: {
    label: string;
    variant: "terlaris" | "siap-huni" | "rooftop";
  };
}

export interface Facility {
  icon: string;
  label: string;
}

export interface POI {
  name: string;
  minutes: number;
}

export interface FaqItem {
  q: string;
  a: string;
  todo?: boolean;
}

export interface FaqCategory {
  category: string;
  items: FaqItem[];
}

export interface LocationConfig {
  address: string;
  mapEmbedUrl: string;
  driveTimes: {
    label: string;
    minutes: number;
  }[];
  pois: POI[];
}
