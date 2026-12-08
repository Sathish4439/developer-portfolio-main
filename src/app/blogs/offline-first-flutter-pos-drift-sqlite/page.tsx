import type { Metadata } from "next";
import Link from "next/link";
import styles from "../flutter-state-management-bloc-provider/page.module.css";

export const metadata: Metadata = {
  title: "Offline-First Flutter POS with Drift SQLite & Printing",
  description:
    "How to build an offline-first Flutter Windows & Android POS using Drift SQLite, background sync queues, and ESC/POS thermal receipt printing.",
  alternates: {
    canonical: "https://www.sathishdev.in/blogs/offline-first-flutter-pos-drift-sqlite",
  },
  openGraph: {
    title: "Offline-First Flutter POS with Drift SQLite & Printing",
    description:
      "How to build an offline-first Flutter Windows & Android POS using Drift SQLite, background sync queues, and ESC/POS thermal receipt printing.",
    url: "https://www.sathishdev.in/blogs/offline-first-flutter-pos-drift-sqlite",
  },
};

export default function OfflineFirstFlutterPosBlog() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Offline-First Flutter POS Architecture with Drift SQLite & Thermal Printing",
            "description":
              "Production guide for building zero-downtime Windows and Android billing software using Flutter, Drift SQLite, outbox sync queues, and ESC/POS printers.",
            "author": {
              "@type": "Person",
              "name": "Sathish G",
              "url": "https://www.sathishdev.in",
            },
            "publisher": {
              "@type": "Person",
              "name": "Sathish G",
              "url": "https://www.sathishdev.in",
            },
            "datePublished": "2026-12-08",
            "url": "https://www.sathishdev.in/blogs/offline-first-flutter-pos-drift-sqlite",
          }),
        }}
      />

      <div className={styles.container}>
        <div className={styles.backLinkWrap}>
          <Link href="/blogs" className={styles.backLink}>
            <span className={styles.backIcon}>&larr;</span>
            <span className={styles.backText}>Back to Blogs</span>
          </Link>
        </div>

        <div className={styles.badge}>FLUTTER DESKTOP &amp; POS</div>
        <h1 className={styles.title}>
          OFFLINE-FIRST FLUTTER POS WITH DRIFT SQLITE &amp; THERMAL PRINTING
        </h1>

        <div className={styles.metaRow}>
          <span>Published: Dec 2026</span>
          <span>&bull;</span>
          <span>7 min read</span>
          <span>&bull;</span>
          <span>By Sathish G</span>
        </div>

        <article className={styles.articleBody}>
          <div
            style={{
              background: "rgba(163, 230, 53, 0.06)",
              border: "1px solid rgba(163, 230, 53, 0.25)",
              borderRadius: "10px",
              padding: "1rem 1.25rem",
              marginBottom: "1.5rem",
            }}
          >
            <strong style={{ color: "#a3e635" }}>Quick Answer:</strong>{" "}
            A retail POS cannot pause checkout when Wi-Fi drops. Write every invoice first to a local{" "}
            <strong>Drift (SQLite)</strong> database with a monotonic outbox table, print immediately over USB/LAN ESC/POS, and let a background worker reconcile deltas to PostgreSQL once connectivity returns.
          </div>

          <p>
            When engineering billing software for supermarkets, pharmacies, and textile showrooms across Tamil Nadu, internet reliability is never guaranteed. If your billing screen waits on a cloud REST call before printing a bill, a 10-second ISP hiccup creates a queue at the counter.
          </p>

          <h2>1. Local-First Schema Design in Drift</h2>
          <p>
            Unlike untyped key-value stores, Drift gives compile-time SQL verification, reactive <code>watch()</code> streams for instant barcode search, and WAL (Write-Ahead Logging) mode so reads never block writes during peak billing hours.
          </p>
          <ul>
            <li><strong>Indexed Barcode Lookups:</strong> Keep SKU and barcode columns indexed so 25,000+ products filter in under 8ms on mid-range Windows or Android hardware.</li>
            <li><strong>Immutable Invoice Rows:</strong> Store tax rates, HSN codes, and unit discounts directly on the invoice line item rather than referencing mutable catalog prices.</li>
          </ul>

          <h2>2. The Outbox Sync Queue Pattern</h2>
          <p>
            Every completed bill executes inside a single SQLite transaction: insert invoice header, insert line items, decrement local stock, and append a JSON payload into a <code>sync_outbox</code> table with an idempotency UUID.
          </p>
          <pre>{`await db.transaction(() async {
  await db.into(db.invoices).insert(invoiceRow);
  await db.into(db.syncOutbox).insert(OutboxCompanion.insert(
    eventId: const Uuid().v4(),
    payload: jsonEncode(invoicePayload),
  ));
});`}</pre>

          <h2>3. Zero-Latency ESC/POS Thermal Receipt Printing</h2>
          <p>
            Cashiers expect receipts in under a second. Build byte buffers directly from the local invoice model and dispatch over Windows raw USB/COM port or LAN TCP socket (port <code>9100</code>) without waiting for cloud PDF generation.
          </p>

          <h2>Build Custom Billing or Desktop Software</h2>
          <p>
            See this architecture running in production in my{" "}
            <Link href="/work/myshop-pos" style={{ color: "#a3e635", textDecoration: "underline" }}>
              MyShop POS Case Study
            </Link>
            . Looking for a{" "}
            <Link href="/windows-desktop-app-developer" style={{ color: "#a3e635", textDecoration: "underline" }}>
              Windows desktop app developer
            </Link>{" "}
            or{" "}
            <Link href="/services/flutter-development" style={{ color: "#a3e635", textDecoration: "underline" }}>
              Flutter development services
            </Link>
            ?{" "}
            <Link href="/contact" style={{ color: "#a3e635", textDecoration: "underline" }}>
              Request a scoping call
            </Link>.
          </p>
        </article>
      </div>
    </main>
  );
}
