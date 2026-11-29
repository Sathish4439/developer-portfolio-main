export function trackConversion(eventName: string, params?: Record<string, any>) {
  if (typeof window !== "undefined") {
    try {
      if ((window as any).gtag) {
        (window as any).gtag("event", eventName, params);
      }
      window.dispatchEvent(new CustomEvent("app:track", { detail: { eventName, params } }));
    } catch {
      // Ignore tracking errors in environments where analytics is blocked
    }
  }
}
