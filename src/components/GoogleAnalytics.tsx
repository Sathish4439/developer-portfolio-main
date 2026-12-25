import Script from "next/script";
import AnalyticsTracker from "./AnalyticsTracker";

interface GoogleAnalyticsProps {
  gaId?: string;
  nonce?: string;
}

export default function GoogleAnalytics({ gaId, nonce }: GoogleAnalyticsProps) {
  if (!gaId) {
    return null;
  }

  const isDev = process.env.NODE_ENV !== "production";

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
        nonce={nonce}
      />
      <Script id="ga4-init" strategy="afterInteractive" nonce={nonce}>
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${gaId}', {
            send_page_view: false,
            anonymize_ip: true${isDev ? ",\n            debug_mode: true" : ""}
          });
        `}
      </Script>
      <AnalyticsTracker />
    </>
  );
}
