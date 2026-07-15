import { test, expect } from "@playwright/test";

test.describe("WhatsApp CTA Viewport Visibility", () => {
  test("shows correct CTA on desktop viewport", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop only test");

    await page.goto("/");

    // Floating bubble should be visible on desktop
    const floatBubble = page.locator("#whatsapp-float-bubble");
    await expect(floatBubble).toBeVisible();

    // Sticky bottom bar should be hidden on desktop
    const stickyBar = page.locator("#whatsapp-sticky-bar");
    await expect(stickyBar).toBeHidden();
  });

  test("shows correct CTA on mobile viewport", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Mobile only test");

    await page.goto("/");

    // Floating bubble should be hidden on mobile
    const floatBubble = page.locator("#whatsapp-float-bubble");
    await expect(floatBubble).toBeHidden();

    // Sticky bottom bar should be visible on mobile
    const stickyBar = page.locator("#whatsapp-sticky-bar");
    await expect(stickyBar).toBeVisible();
  });
});
