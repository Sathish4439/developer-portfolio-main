import type { Metadata } from "next";
import Link from "next/link";
import styles from "../services/saas-development/page.module.css";
import CostEstimator from "../../components/CostEstimator";
import RelatedItems from "../../components/RelatedItems";

export const metadata: Metadata = {
  title: "App & Website Development Cost in India | Sathish G",
  description:
    "Transparent software pricing in India: websites from ₹20,000, GST billing POS from ₹25,000, Flutter Android/iOS apps from ₹45,000, SaaS & AI from ₹35,000.",
  alternates: {
    canonical: "https://www.sathishdev.in/pricing",
  },
  openGraph: {
    title: "App, Website & Software Development Cost in India (2026 Guide) | Sathish G",
    description:
      "Calculate your mobile app, website, billing software, ERP, or AI automation budget in INR or USD with milestone timelines and 100% source code ownership.",
    url: "https://www.sathishdev.in/pricing",
    siteName: "Sathish G",
    type: "website",
    images: [
      {
        url: "https://www.sathishdev.in/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "App & Website Development Pricing in India — Sathish G",
      },
    ],
  },
};

const faqs = [
  {
    q: "How much does mobile app development cost in India in rupees (Android & iOS)?",
    a: "A starter Flutter Android app or MVP typically costs ₹45,000–₹75,000 (3–4 weeks). A full production Android + iOS mobile app with Node.js backend APIs, Razorpay/UPI checkout, and admin dashboard generally ranges from ₹90,000–₹1,75,000 (5–8 weeks). Complex booking, grocery delivery, or 3-app food delivery ecosystems range from ₹1,85,000–₹3,50,000.",
  },
  {
    q: "What is the static, dynamic & e-commerce website development cost in India (2026)?",
    a: "A high-speed static or corporate Next.js business website starts at ₹20,000–₹35,000 (2 weeks). Dynamic websites with CMS dashboards, lead portals, and PostgreSQL databases cost ₹40,000–₹85,000, while custom e-commerce websites with Razorpay/UPI checkout and GST invoices start from ₹45,000–₹1,25,000.",
  },
  {
    q: "What is MVP development cost and AI chatbot / Voice AI price in India?",
    a: "Startup MVPs (web + backend or Flutter + API) start at ₹65,000–₹1,80,000 in 4–8 weeks. Custom RAG website chatbots or WhatsApp Business API workflows start at ₹35,000–₹65,000, and autonomous AI calling agents with an Indian phone number range from ₹80,000–₹2,50,000+ depending on call concurrency.",
  },
  {
    q: "What is ERP system cost for a small business vs monthly SaaS or maintenance retainers?",
    a: "Offline GST billing POS software starts from ₹25,000, and custom ERP software for small manufacturing or textile units starts at ₹65,000–₹2,80,000 one-time with zero monthly per-user seat fees and 100% source code ownership. Ongoing website maintenance, speed optimization, and SEO retainers are flexible monthly plans.",
  },
  {
    q: "How are payments structured for software projects?",
    a: "Projects follow milestone-based billing: an initial kickoff milestone to start architecture and UI setup, mid-sprint review delivery milestones (deployed to staging so you test real builds), and final payment upon Play Store / production launch and GitHub repository handover.",
  },
];

export default function PricingPage() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "Custom App, Website, ERP & AI Development Pricing India",
              "serviceType": "Software Development Cost & Estimation",
              "description":
                "Transparent fixed-milestone software development pricing across India for Next.js websites, Flutter Android/iOS mobile apps, offline billing POS/ERP, SaaS platforms, and AI automation.",
              "provider": {
                "@type": "Person",
                "name": "Sathish G",
                "url": "https://www.sathishdev.in",
              },
              "areaServed": [
                { "@type": "Country", "name": "India" },
                { "@type": "AdministrativeArea", "name": "Tamil Nadu" },
                { "@type": "Country", "name": "United States" },
                { "@type": "Country", "name": "United Kingdom" },
                { "@type": "Country", "name": "United Arab Emirates" },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              "name": "App & Website Development Cost in India | Sathish G",
              "url": "https://www.sathishdev.in/pricing",
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqs.map((item) => ({
                "@type": "Question",
                "name": item.q,
                "acceptedAnswer": { "@type": "Answer", "text": item.a },
              })),
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sathishdev.in" },
                { "@type": "ListItem", "position": 2, "name": "Pricing", "item": "https://www.sathishdev.in/pricing" },
              ],
            },
          ]),
        }}
      />

      <div className={styles.container}>
        <div className={styles.backLinkWrap}>
          <Link href="/" className={styles.backLink}>
            <span className={styles.backIcon}>&larr;</span>
            <span className={styles.backText}>Back to Home</span>
          </Link>
        </div>

        <section className={styles.hero} style={{ marginBottom: "2.5rem" }}>
          <span className={styles.badge}>INDIA &amp; GLOBAL SOFTWARE PRICING GUIDE</span>
          <h1 className={styles.title}>App, Website &amp; Software Development Cost in India</h1>
          <p className={styles.lead}>
            Clear starting ranges before you book a call. Whether you are a startup founder in Bengaluru, Mumbai, or Delhi looking to hire a mobile app developer, or a business owner in Tamil Nadu comparing billing software prices, every project includes milestone reviews and 100% source code ownership.
          </p>
        </section>

        <CostEstimator />

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Standard Package &amp; Rate Comparison (India)</h2>
          <p style={{ color: "#a1a1aa", marginBottom: "1.25rem", lineHeight: 1.6 }}>
            Below is a breakdown of typical project costs across websites (including{" "}
            <Link href="/web-developer-karur" style={{ color: "#a3e635", textDecoration: "underline" }}>
              web designer in Karur
            </Link>
            ), mobile apps, billing software, SaaS products, and AI agents. Need an exact quote tailored to your screens?{" "}
            <Link href="/contact" style={{ color: "#a3e635", textDecoration: "underline" }}>
              Request a written scope breakdown
            </Link>
            .
          </p>

          <div style={{ overflowX: "auto", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.94rem" }}>
              <thead>
                <tr style={{ background: "rgba(163, 230, 53, 0.1)", color: "#a3e635", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
                  <th style={{ padding: "0.95rem 1rem" }}>Software Type</th>
                  <th style={{ padding: "0.95rem 1rem" }}>Starting Cost (INR)</th>
                  <th style={{ padding: "0.95rem 1rem" }}>Global / USD</th>
                  <th style={{ padding: "0.95rem 1rem" }}>Timeline</th>
                  <th style={{ padding: "0.95rem 1rem" }}>Best Fit For</th>
                </tr>
              </thead>
              <tbody style={{ color: "#e4e4e7" }}>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>
                    <Link href="/services/react-development" style={{ color: "#fff", textDecoration: "underline" }}>
                      Business Website (Next.js SEO)
                    </Link>
                  </td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a3e635", fontWeight: 700 }}>₹20,000 – ₹85,000</td>
                  <td style={{ padding: "0.9rem 1rem" }}>$350 – $1,400</td>
                  <td style={{ padding: "0.9rem 1rem" }}>2 – 4 weeks</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>Lead-gen sites, B2B portfolios, local &amp; national SEO</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>
                    <Link href="/grocery-billing-software-india" style={{ color: "#fff", textDecoration: "underline" }}>
                      Grocery &amp; GST Billing POS
                    </Link>
                  </td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a3e635", fontWeight: 700 }}>₹25,000 – ₹1,25,000</td>
                  <td style={{ padding: "0.9rem 1rem" }}>$400 – $2,100</td>
                  <td style={{ padding: "0.9rem 1rem" }}>2 – 6 weeks</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>Supermarkets, wholesale shops, barcode &amp; thermal bill</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>
                    <Link href="/freelance-flutter-developer" style={{ color: "#fff", textDecoration: "underline" }}>
                      Flutter Mobile App (Android + iOS)
                    </Link>
                  </td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a3e635", fontWeight: 700 }}>₹45,000 – ₹1,75,000</td>
                  <td style={{ padding: "0.9rem 1rem" }}>$800 – $2,900</td>
                  <td style={{ padding: "0.9rem 1rem" }}>3 – 8 weeks</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>Startups, ordering apps, LMS, rider &amp; delivery apps</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>
                    <Link href="/textile-erp-software-india" style={{ color: "#fff", textDecoration: "underline" }}>
                      Custom Textile / Business ERP
                    </Link>
                  </td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a3e635", fontWeight: 700 }}>₹65,000 – ₹2,80,000</td>
                  <td style={{ padding: "0.9rem 1rem" }}>$1,100 – $4,800</td>
                  <td style={{ padding: "0.9rem 1rem" }}>4 – 12 weeks</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>Factories, export mills, multi-branch stock &amp; payroll</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>
                    <Link href="/services/ai-automation" style={{ color: "#fff", textDecoration: "underline" }}>
                      AI Chatbot, WhatsApp &amp; Voice AI
                    </Link>
                  </td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a3e635", fontWeight: 700 }}>₹35,000 – ₹1,50,000+</td>
                  <td style={{ padding: "0.9rem 1rem" }}>$600 – $2,500+</td>
                  <td style={{ padding: "0.9rem 1rem" }}>2 – 6 weeks</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>24/7 customer support, RAG PDF search, AI call agents</td>
                </tr>
                <tr>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>
                    <Link href="/full-stack-developer" style={{ color: "#fff", textDecoration: "underline" }}>
                      SaaS / Dedicated Retainer
                    </Link>
                  </td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a3e635", fontWeight: 700 }}>₹65,000 – ₹2,20,000+</td>
                  <td style={{ padding: "0.9rem 1rem" }}>$1,100 – $3,600+</td>
                  <td style={{ padding: "0.9rem 1rem" }}>4 – 10 weeks</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>Funded MVPs, multi-tenant dashboards, ongoing CTO sprints</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>What Affects Final Software Cost?</h2>
          <div className={styles.grid}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>1. Number of User Roles &amp; Apps</h3>
              <p className={styles.cardDesc}>
                A single customer app costs much less than a three-app marketplace (Customer + Store + Rider like{" "}
                <Link href="/work/judah-food-delivery" style={{ color: "#a3e635", textDecoration: "underline" }}>
                  Judah Food Delivery
                </Link>
                ). Starting with a single validated MVP workflow keeps your initial budget lean.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>2. Offline Sync, Hardware &amp; APIs</h3>
              <p className={styles.cardDesc}>
                Bluetooth thermal printers, barcode hardware, live GPS WebSockets, or Tally/GST sync add specialized engineering compared to standard CRUD forms — and avoid expensive monthly SaaS seat fees long term.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>3. Direct Engineer vs. Agency Overhead</h3>
              <p className={styles.cardDesc}>
                Working directly with a senior full-stack &amp; mobile developer eliminates 30–50% agency account-manager markup while keeping Git commits, AWS infrastructure, and code reviews transparent — plus optional{" "}
                <Link href="/services/maintenance-and-seo" style={{ color: "#a3e635", textDecoration: "underline" }}>
                  website maintenance &amp; SEO retainers
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Pricing &amp; Hiring FAQs</h2>
          {faqs.map((item) => (
            <div key={item.q} className={styles.faqItem}>
              <div className={styles.faqQ}>{item.q}</div>
              <div className={styles.faqA}>{item.a}</div>
            </div>
          ))}
        </section>

        <RelatedItems
          title="Explore Services &amp; Live Builds"
          items={[
            {
              title: "Hire Freelance Flutter Developer (India)",
              description: "Production Android & iOS apps live on Google Play with offline SQLite, Razorpay & clean architecture.",
              href: "/freelance-flutter-developer",
            },
            {
              title: "AI Automation & Voice AI Services",
              description: "Custom Voice AI calling agents, RAG document chatbots & WhatsApp Business API workflows.",
              href: "/services/ai-automation",
            },
            {
              title: "Software & App Development in Karur & Coimbatore",
              description: "Regional ERP, textile billing POS, and business mobile apps with zero recurring seat fees.",
              href: "/app-developer-karur",
            },
          ]}
        />

        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>Need an Exact Fixed Quote for Your Project?</h2>
          <p style={{ color: "#d4d4d8", maxWidth: "600px", margin: "0 auto 1.5rem" }}>
            Send a short voice note or 3-bullet feature list. You will receive a clear breakdown of screens, timeline, and cost within 24 hours.
          </p>
          <Link href="/contact" className={styles.ctaBtn}>
            Get Your Free Project Estimate &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
