"use client";

import { Suspense, useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { trackConversion } from "../utils/analytics";

function AnalyticsTrackerInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedPath = useRef<string | null>(null);

  // Track page_view on initial load and every App Router client navigation
  useEffect(() => {
    const query = searchParams?.toString();
    const pagePath = query ? `${pathname}?${query}` : pathname;

    if (lastTrackedPath.current === pagePath) return;
    lastTrackedPath.current = pagePath;

    if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
      (window as any).gtag("event", "page_view", {
        page_path: pagePath,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
  }, [pathname, searchParams]);

  // Global delegated click listener covering all 51 pages without per-page edits
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest?.("a") as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href") || "";
      const href = anchor.href || rawHref;
      const pagePath = window.location.pathname;
      const linkText = (anchor.textContent || "").trim().slice(0, 60);

      if (rawHref.startsWith("tel:")) {
        trackConversion("phone_click", { page_path: pagePath, link_text: linkText });
        return;
      }

      if (rawHref.startsWith("mailto:")) {
        // Avoid double-firing if the element already uses an explicit onClick tracker on /contact
        if (!anchor.dataset.tracked) {
          trackConversion("email_click", { page_path: pagePath, link_text: linkText });
        }
        return;
      }

      if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) {
        if (!anchor.dataset.tracked) {
          trackConversion("whatsapp_click", {
            page_path: pagePath,
            link_url: href,
            link_text: linkText,
          });
        }
        return;
      }

      if (/\.pdf(\?|#|$)/i.test(rawHref)) {
        // Tracked natively by GA4 Enhanced Measurement (`file_download`) — avoid duplicate custom event
        return;
      }

      // Outbound external links are tracked natively by GA4 Enhanced Measurement (`click`)
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, []);

  return null;
}

export default function AnalyticsTracker() {
  return (
    <Suspense fallback={null}>
      <AnalyticsTrackerInner />
    </Suspense>
  );
}
