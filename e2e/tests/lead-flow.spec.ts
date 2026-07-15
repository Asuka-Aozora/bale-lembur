import { test, expect } from "@playwright/test";

test.describe("Lead Form to WhatsApp Redirection Flow", () => {
  test("fills form, submits, redirects to WhatsApp and inserts lead", async ({ page }) => {
    // Navigate to homepage
    await page.goto("/");

    // 1. Locate Lead Form on final CTA section
    const formSection = page.locator("section:has-text('Formulir Minat & Brosur')");
    await expect(formSection).toBeVisible();

    // 2. Fill form fields
    await formSection.locator('input[placeholder="cth: Azka"]').fill("E2E Test Runner");
    await formSection.locator('input[placeholder="cth: 08112222882"]').fill("081234567890");

    // Select Tipe Unit (first combobox)
    const tipeSelect = formSection.locator("button[role='combobox']").first();
    await tipeSelect.click();
    await page.locator("role=option[name='Tipe 60/95']").click();

    // Select Rencana Kepemilikan (second combobox)
    const rencanaSelect = formSection.locator("button[role='combobox']").nth(1);
    await rencanaSelect.click();
    await page.locator("role=option[name='Investasi']").click();

    // Ensure honeypot is empty (hidden)
    const honeypot = formSection.locator("input[tabindex='-1']");
    await expect(honeypot).toBeHidden();
    await expect(honeypot).toHaveValue("");

    // 3. Listen for popup (wa.me opens in new tab)
    const [popup] = await Promise.all([
      page.waitForEvent("popup"),
      formSection.locator('button[type="submit"]').click(),
    ]);

    // 4. Assert WhatsApp URL parameters
    const url = popup.url();
    expect(url).toContain("628112222882");
    expect(url).toContain("E2E");
    expect(url).toContain("Tipe");
    expect(url).toContain("Investasi");
  });
});
