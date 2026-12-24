import type { Metadata } from "next";
import Link from "next/link";
import styles from "../services/saas-development/page.module.css";
import RelatedItems from "../../components/RelatedItems";

export const metadata: Metadata = {
  title: "Textile ERP & Accounting Software India | Custom Mill Systems",
  description:
    "Custom textile ERP & accounting software across India (Karur, Tiruppur, Erode, Surat). Yarn/grey cloth tracking, dyeing job cards, export packing & GST billing with zero seat fees.",
  alternates: {
    canonical: "https://www.sathishdev.in/textile-erp-software-india",
  },
  openGraph: {
    title: "Textile ERP & Accounting Software India | Custom Mill Systems",
    description:
      "Bespoke textile ERP for spinning, weaving, dyeing, processing & export houses across Karur, Tiruppur, Erode, and Surat — full source code ownership.",
    url: "https://www.sathishdev.in/textile-erp-software-india",
    siteName: "Sathish G",
    type: "website",
    images: [
      {
        url: "https://www.sathishdev.in/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Custom Textile ERP & Accounting Software India — Sathish G",
      },
    ],
  },
};

const faqs = [
  {
    q: "What makes custom textile ERP better than generic accounting software?",
    a: "Generic tools only record final invoices. A custom textile ERP tracks yarn counts, lot/cone weights, weaver & dyeing contractor outward/inward challans, process shrinkage/wastage, grey-to-finished meter reconciliation, buyer PO status, and Tally/GST export in one workflow.",
  },
  {
    q: "Do you build textile ERP for mills and exporters outside Tamil Nadu, such as Surat or Mumbai?",
    a: "Yes. Having engineered manufacturing and home-textile ERP systems for Karur, Tiruppur, and Erode units, I work with textile manufacturers, dyeing houses, and saree/fabric exporters across Surat, Mumbai, Delhi NCR, and Panipat remotely — with milestone staging builds every week.",
  },
  {
    q: "How much does custom textile ERP software cost in India?",
    a: "Modular workflows (such as dyeing challan tracking + grey cloth stock + GST billing) start around ₹65,000–₹1,25,000. Full multi-department ERPs covering yarn purchase, looms, processing, carton barcode packing, export documentation, and payroll range from ₹1,40,000–₹2,80,000 with zero recurring per-user fees.",
  },
  {
    q: "Can supervisors use the ERP on mobile phones in the factory or godown?",
    a: "Yes. Alongside the Next.js/React web control panel for owners and accountants, floor supervisors get an offline-capable Flutter Android mobile/tablet app to log job cards, bale QR codes, and dispatch slips directly on the shop floor.",
  },
];

export default function TextileErpSoftwareIndiaPage() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "Custom Textile ERP & Accounting Software India",
              "serviceType": "Textile Manufacturing ERP Development",
              "description":
                "Custom textile ERP, loom/dyeing job-work tracking, inventory reconciliation, and GST/export billing software for Indian textile businesses across Karur, Tiruppur, Erode, and Surat.",
              "provider": {
                "@type": "Person",
                "name": "Sathish G",
                "url": "https://www.sathishdev.in",
              },
              "areaServed": [
                { "@type": "Country", "name": "India" },
                { "@type": "City", "name": "Karur" },
                { "@type": "City", "name": "Tiruppur" },
                { "@type": "City", "name": "Coimbatore" },
                { "@type": "City", "name": "Erode" },
                { "@type": "City", "name": "Surat" },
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
                { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.sathishdev.in/services" },
                { "@type": "ListItem", "position": 3, "name": "Textile ERP Software India", "item": "https://www.sathishdev.in/textile-erp-software-india" },
              ],
            },
          ]),
        }}
      />

      <div className={styles.container}>
        <div className={styles.backLinkWrap}>
          <Link href="/erp-software-developer-coimbatore" className={styles.backLink}>
            <span className={styles.backIcon}>&larr;</span>
            <span className={styles.backText}>Back to Custom ERP Solutions</span>
          </Link>
        </div>

        <section className={styles.hero}>
          <span className={styles.badge}>TEXTILE &amp; GARMENT MANUFACTURING ERP INDIA</span>
          <h1 className={styles.title}>Custom Textile &amp; Garment ERP Software in India</h1>
          <p className={styles.lead}>
            Purpose-built ERP software for the textile industry and garment manufacturing companies in India — from Karur home-textile exporters and Tiruppur knitwear units to Erode looms and Surat mills. Manage warehouse &amp; inventory stock, dyeing job-cards, meter shrinkage, carton packing, and Tally-ready GST billing with transparent{" "}
            <Link href="/pricing" style={{ color: "#a3e635", textDecoration: "underline" }}>custom ERP development cost in India</Link>{" "}
            and zero monthly seat fees.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Core Textile ERP Modules Engineered Around Your Mill</h2>
          <div style={{ overflowX: "auto", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", marginBottom: "2rem" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.94rem" }}>
              <thead>
                <tr style={{ background: "rgba(163, 230, 53, 0.1)", color: "#a3e635", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
                  <th style={{ padding: "0.95rem 1rem" }}>Stage / Department</th>
                  <th style={{ padding: "0.95rem 1rem" }}>Tracked Data &amp; Controls</th>
                  <th style={{ padding: "0.95rem 1rem" }}>Business Impact</th>
                </tr>
              </thead>
              <tbody style={{ color: "#e4e4e7" }}>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>Yarn &amp; Grey Stock</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>Lot/bag weights, count, mill supplier inward, weaver issue slips</td>
                  <td style={{ padding: "0.9rem 1rem" }}>Eliminates unaccounted yarn shortage</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>Dyeing &amp; Job-Work</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>Shade/batch cards, outward vs inward meter &amp; kg reconciliation, wastage %</td>
                  <td style={{ padding: "0.9rem 1rem" }}>Flags delays &amp; excess shrinkage early</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>Stitching, QC &amp; Packing</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>Barcode bale/carton labels, piece-rate tailor payroll, buyer PO dispatch</td>
                  <td style={{ padding: "0.9rem 1rem" }}>Accurate export &amp; domestic packing lists</td>
                </tr>
                <tr>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>Textile Accounting &amp; GST</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>HSN invoices, e-way CSV, broker commission ledgers, Tally export &amp; WhatsApp PDFs</td>
                  <td style={{ padding: "0.9rem 1rem" }}>Instant party outstanding &amp; audit clarity</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Regional Textile Hub Pages &amp; Guides</h2>
          <div className={styles.grid}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Karur Home Textile &amp; Export ERP</h3>
              <p className={styles.cardDesc}>
                Weaving, dyeing, stitching, and overseas buyer portal workflows tailored for Karur exporters.{" "}
                <Link href="/app-developer-karur" style={{ color: "#a3e635", textDecoration: "underline" }}>
                  Explore Karur Solutions &rarr;
                </Link>
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Tiruppur Garment &amp; Knitwear ERP</h3>
              <p className={styles.cardDesc}>
                Size-ratio tracking, dyehouse job registers, and carton barcoding for Tiruppur garment factories.{" "}
                <Link href="/garment-erp-software-tirupur" style={{ color: "#a3e635", textDecoration: "underline" }}>
                  Explore Tiruppur ERP &rarr;
                </Link>
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Surat, Erode &amp; Pan-India Custom Builds</h3>
              <p className={styles.cardDesc}>
                Bespoke web + offline Android floor apps deployed for sari/fabric mills and wholesalers with{" "}
                <Link href="/pricing" style={{ color: "#a3e635", textDecoration: "underline" }}>
                  transparent milestone pricing
                </Link>
                .
              </p>
            </div>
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
          title="Related Manufacturing &amp; ERP Resources"
          items={[
            {
              title: "ERPNext vs Custom ERP & Tally Alternative (2026)",
              description: "3-year comparison of Tally + Excel, ERPNext customization, and custom Flutter + Node.js ERPs.",
              href: "/blogs/erpnext-vs-custom-erp-tally-alternative",
            },
            {
              title: "Textile ERP Guide for Karur Exporters",
              description: "Deep dive into eliminating register-book delays across weaving, dyeing & finishing stages.",
              href: "/blogs/textile-erp-software-karur",
            },
            {
              title: "Premium Parts Multi-Role ERP Case Study",
              description: "Offline-first Flutter ERP + Node.js/Prisma API automating QR inventory & commission payroll.",
              href: "/work/premium-parts",
            },
            {
              title: "Software & ERP Cost Estimator (India)",
              description: "Compare modular vs full-factory textile ERP investment & delivery timelines.",
              href: "/pricing",
            },
          ]}
        />

        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>Replace Manual Registers &amp; Excel Ledgers</h2>
          <p style={{ color: "#d4d4d8", maxWidth: "600px", margin: "0 auto 1.5rem" }}>
            Share your mill or wholesale workflow and get a tailored module breakdown, timeline, and fixed quote within 24 hours.
          </p>
          <Link href="/contact" className={styles.ctaBtn}>
            Request Textile ERP Consultation &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
