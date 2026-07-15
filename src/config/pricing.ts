import type { PricePair } from "@/types/content";

// TODO(owner): Confirm pricing values (catalog vs promo flyer 425jt/525jt)
export const pricing: Record<"45" | "60", PricePair> = {
  "45": {
    strikethrough: 575000000,
    promo: 475000000,
  },
  "60": {
    strikethrough: 750000000,
    promo: 675000000,
  },
};
