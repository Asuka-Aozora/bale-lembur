export function trackEvent(
  eventName: string,
  eventParams?: Record<string, any>,
) {
  if (typeof window === "undefined") return;

  // 1. Google Tag Manager
  try {
    const dataLayer = (window as any).dataLayer || [];
    dataLayer.push({
      event: eventName,
      ...eventParams,
    });
    (window as any).dataLayer = dataLayer;
  } catch (error) {
    console.error("GTM track error:", error);
  }

  // 2. Meta Pixel (Facebook Pixel)
  try {
    const fbq = (window as any).fbq;
    if (typeof fbq === "function") {
      if (eventName === "form_submit") {
        fbq("track", "Lead", eventParams);
      } else {
        fbq("trackCustom", eventName, eventParams);
      }
    }
  } catch (error) {
    console.error("Meta Pixel track error:", error);
  }
}
