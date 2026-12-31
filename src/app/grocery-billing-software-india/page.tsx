import type { Metadata } from "next";
import Link from "next/link";
import styles from "../services/saas-development/page.module.css";
import RelatedItems from "../../components/RelatedItems";

export const metadata: Metadata = {
  title: "Grocery & Supermarket Billing Software India | MyShop POS",
  description:
    "Offline-first grocery billing software & supermarket POS in India from ₹25,000. Barcode scan, 58mm/80mm thermal receipts, GST & WhatsApp Khata — zero monthly seat fees.",
  alternates: {
    canonical: "https://www.sathishdev.in/grocery-billing-software-india",
  },
  openGraph: {
    title: "Grocery & Supermarket Billing Software India | MyShop POS",
    description:
      "Fast offline GST billing software for kirana stores, supermarkets & wholesale shops across India. Barcode scan, ESC/POS thermal print & WhatsApp Khata.",
    url: "https://www.sathishdev.in/grocery-billing-software-india",
    siteName: "Sathish G",
    type: "website",
    images: [
      {
        url: "https://www.sathishdev.in/projects/myshop/01_dashboard.jpg",
        width: 1200,
        height: 630,
        alt: "MyShop POS — Grocery & Retail Billing Software India",
      },
    ],
  },
};

const faqs = [
  {
    q: "What is the price of grocery & supermarket billing software in India?",
    a: "You can try MyShop POS directly on Google Play or build a custom-branded retail billing setup starting from ₹25,000 (Starter single-store offline GST POS) up to ₹65,000–₹1,25,000 for multi-counter sync, supplier purchase orders, and custom wholesale pricing tiers — with zero recurring per-user monthly license fees.",
  },
  {
    q: "Does the billing software work without an internet connection?",
    a: "Yes. Built on Flutter with an offline-first Drift SQLite WAL database, checkout, barcode scanning, GST bill printing, and customer Khata ledger updates keep working at sub-second speed even when store Wi-Fi or mobile data drops.",
  },
  {
    q: "Which thermal printers and barcode scanners are supported?",
    a: "MyShop POS supports standard 58mm and 80mm Bluetooth/USB ESC/POS thermal receipt printers as well as USB/Bluetooth barcode scanners and mobile camera barcode scanning.",
  },
  {
    q: "Can I customize it for wholesale, hardware, or multi-branch shops?",
    a: "Yes. Because you work directly with the engineer who built MyShop POS, custom workflows such as wholesale vs retail rate tiers, Tally CSV export, GST reports, and WhatsApp credit reminders can be tailored to your shop.",
  },
];

export default function GroceryBillingSoftwareIndiaPage() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "MyShop POS — Grocery & Retail Billing Software",
              "applicationCategory": "BusinessApplication",
              "operatingSystem": "Android, Windows, Web",
              "url": "https://www.sathishdev.in/grocery-billing-software-india",
              "author": {
                "@type": "Person",
                "name": "Sathish G",
                "url": "https://www.sathishdev.in",
              },
              "offers": {
                "@type": "Offer",
                "price": "25000",
                "priceCurrency": "INR",
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "Custom Grocery & Supermarket Billing Software India",
              "serviceType": "Retail POS & GST Billing Software Development",
              "provider": {
                "@type": "Person",
                "name": "Sathish G",
                "url": "https://www.sathishdev.in",
              },
              "areaServed": [
                { "@type": "Country", "name": "India" },
                { "@type": "AdministrativeArea", "name": "Tamil Nadu" },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqs.map((f) => ({
                "@type": "Question",
                "name": f.q,
                "acceptedAnswer": { "@type": "Answer", "text": f.a },
              })),
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sathishdev.in" },
                { "@type": "ListItem", "position": 2, "name": "Pricing", "item": "https://www.sathishdev.in/pricing" },
                { "@type": "ListItem", "position": 3, "name": "Grocery Billing Software India", "item": "https://www.sathishdev.in/grocery-billing-software-india" },
              ],
            },
          ]),
        }}
      />

      <div className={styles.container}>
        <div className={styles.backLinkWrap}>
          <Link href="/pricing" className={styles.backLink}>
            <span className={styles.backIcon}>&larr;</span>
            <span className={styles.backText}>Back to Software Pricing</span>
          </Link>
        </div>

        <section className={styles.hero}>
          <span className={styles.badge}>OFFLINE POS &bull; KIRANA &bull; SUPERMARKET INDIA</span>
          <h1 className={styles.title}>Offline Grocery &amp; Supermarket POS Billing Software in India</h1>
          <p className={styles.lead}>
            100% offline-first POS billing software that keeps running through power cuts and weak store Wi-Fi — replacing slow desktop billing and recurring monthly software subscriptions. Sub-second barcode scanning, 58mm/80mm Bluetooth thermal receipts, GST billing, stock expiry alerts, and 1-click WhatsApp customer Khata ledgers, proven live in{" "}
            <Link href="/work/myshop-pos" style={{ color: "#a3e635", textDecoration: "underline" }}>
              MyShop POS
            </Link>
            .
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", marginTop: "1.5rem" }}>
            <a
              href="https://myshop.sathishdev.in/demo"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaBtn}
              style={{ marginTop: 0 }}
            >
              Try Live In-Browser POS Simulator &rarr;
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.sathishdev.myshop&pcampaignid=web_share"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-block",
                border: "1px solid rgba(163, 230, 53, 0.45)",
                color: "#a3e635",
                fontWeight: 700,
                padding: "0.85rem 1.75rem",
                borderRadius: "9999px",
                textDecoration: "none",
              }}
            >
              Download MyShop on Google Play &rarr;
            </a>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Built for High-Speed Indian Retail &amp; Kirana Checkout</h2>
          <div className={styles.grid}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Sub-Second Barcode Scanner POS &amp; Thermal Print</h3>
              <p className={styles.cardDesc}>
                Designed for retail shops, supermarkets, wholesale counters, and small businesses in India. Scan SKUs via USB/Bluetooth barcode scanner or mobile camera and print crisp 58mm/80mm ESC/POS thermal receipts instantaneously — even during power cuts or 0% Wi-Fi.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>GST Billing Software Price &amp; Stock Control</h3>
              <p className={styles.cardDesc}>
                Track item-level CGST/SGST tax slabs, low-stock alerts, loose weight / unit conversions (kg, g, pcs, pack), supplier purchase bills, and daily profit summaries — transparent{" "}
                <Link href="/pricing" style={{ color: "#a3e635", textDecoration: "underline" }}>GST billing software pricing in India</Link>{" "}
                without monthly seat fees.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Billing Software with WhatsApp Integration</h3>
              <p className={styles.cardDesc}>
                Manage credit (udhaar) balances cleanly and send itemized bills, purchase history, and payment reminders straight to customers on WhatsApp with one tap via our{" "}
                <Link href="/services/ai-automation" style={{ color: "#a3e635", textDecoration: "underline" }}>WhatsApp billing integration</Link>.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Own Your Custom Retail Setup</h3>
              <p className={styles.cardDesc}>
                Need custom multi-branch sync, wholesale rate sheets, or your own branded retail billing software? See{" "}
                <Link href="/pricing" style={{ color: "#a3e635", textDecoration: "underline" }}>
                  India billing software pricing
                </Link>{" "}
                or request a tailored quote.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Grocery Billing Software Price &amp; Comparison</h2>
          <div style={{ overflowX: "auto", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.94rem" }}>
              <thead>
                <tr style={{ background: "rgba(163, 230, 53, 0.1)", color: "#a3e635", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
                  <th style={{ padding: "0.95rem 1rem" }}>Setup Option</th>
                  <th style={{ padding: "0.95rem 1rem" }}>Investment</th>
                  <th style={{ padding: "0.95rem 1rem" }}>Monthly Seat Fees</th>
                  <th style={{ padding: "0.95rem 1rem" }}>Included Capabilities</th>
                </tr>
              </thead>
              <tbody style={{ color: "#e4e4e7" }}>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>MyShop Ready Android POS</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a3e635", fontWeight: 700 }}>Try on Google Play</td>
                  <td style={{ padding: "0.9rem 1rem" }}>Standard app plans</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>Barcode checkout, ESC/POS thermal receipt, Khata &amp; stock tracking</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>Custom Single-Store Retail POS</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a3e635", fontWeight: 700 }}>₹25,000 – ₹45,000</td>
                  <td style={{ padding: "0.9rem 1rem" }}>₹0 / month</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>Custom branding, GST export, offline SQLite, Windows/Android tablet build</td>
                </tr>
                <tr>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>Multi-Branch Supermarket ERP</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a3e635", fontWeight: 700 }}>₹65,000 – ₹1,25,000</td>
                  <td style={{ padding: "0.9rem 1rem" }}>₹0 / month</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>Cloud sync, central godown, wholesale tiers, Tally CSV &amp; 100% source code</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.85rem", flexWrap: "wrap", alignItems: "center" }}>
            <a
              href="https://wa.me/917868031207?text=Hi%20Sathish,%20I%20want%20a%20quote%20for%20offline%20grocery%20billing%20software."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "#25D366",
                color: "#000",
                fontWeight: 700,
                padding: "0.8rem 1.35rem",
                borderRadius: "8px",
                textDecoration: "none",
              }}
            >
              💬 Get Instant Quote on WhatsApp &rarr;
            </a>
            <Link
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                border: "1px solid rgba(163, 230, 53, 0.45)",
                color: "#a3e635",
                padding: "0.8rem 1.35rem",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Request Custom Demo
            </Link>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          {faqs.map((item) => (
            <div key={item.q} className={styles.faqItem}>
              <div className={styles.faqQ}>{item.q}</div>
              <div className={styles.faqA}>{item.a}</div>
            </div>
          ))}
        </section>

        <RelatedItems
          title="Live Case Study &amp; Related Solutions"
          items={[
            {
              title: "MyShop POS — Full Technical Case Study",
              description: "Inside the Drift SQLite offline-first architecture, ESC/POS thermal printing & Next.js portal.",
              href: "/work/myshop-pos",
            },
            {
              title: "Custom ERP & Billing Coimbatore",
              description: "Multi-warehouse inventory, GST invoicing & payroll automation across Coimbatore & Tamil Nadu.",
              href: "/erp-software-developer-coimbatore",
            },
            {
              title: "App & Website Cost Estimator (India)",
              description: "Calculate budget & timelines across mobile apps, websites, POS billing, and custom ERPs.",
              href: "/pricing",
            },
          ]}
        />

        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>Upgrade Your Shop Billing Without Monthly Per-User Fees</h2>
          <p style={{ color: "#d4d4d8", maxWidth: "600px", margin: "0 auto 1.5rem" }}>
            Test MyShop live today or message me to scope custom retail/supermarket billing software for your store counters.
          </p>
          <Link href="/contact" className={styles.ctaBtn}>
            Request Custom Retail POS Demo &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
