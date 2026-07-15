import assert from "node:assert";
import { facilities } from "./facilities";
import { faq } from "./faq";
import { pricing } from "./pricing";
import { units } from "./units";

try {
  // 1. Assert each unit references a valid price key
  for (const u of units) {
    assert(
      pricing[u.priceKey],
      `Unit "${u.slug}" references invalid price key "${u.priceKey}"`,
    );
  }

  // 2. Assert exactly 6 facilities (as specified in the PRD/global constraints)
  assert(
    facilities.length === 6,
    `Expected exactly 6 facilities, got ${facilities.length}`,
  );

  // 3. Assert exactly 6 FAQ categories
  assert(
    faq.length === 6,
    `Expected exactly 6 FAQ categories, got ${faq.length}`,
  );

  // 4. Assert promo price is less than strikethrough price
  for (const [key, p] of Object.entries(pricing)) {
    assert(
      p.promo < p.strikethrough,
      `Promo price for key "${key}" must be less than strikethrough price`,
    );
  }

  console.log("config OK");
} catch (error) {
  console.error("Config check failed:", error);
  process.exit(1);
}
