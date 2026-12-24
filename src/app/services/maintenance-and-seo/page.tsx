import type { Metadata } from "next";
import Link from "next/link";
import styles from "../saas-development/page.module.css";
import RelatedItems from "../../../components/RelatedItems";

export const metadata: Metadata = {
  title: "Website Maintenance, Speed & Local SEO India | Sathish G",
  description:
    "Website maintenance services, website redesign, Core Web Vitals speed optimization, Flutter app support & Karur/Coimbatore local & AI SEO from ₹8,000/mo.",
  alternates: {
    canonical: "https://www.sathishdev.in/services/maintenance-and-seo",
  },
  openGraph: {
    title: "Website Maintenance, Speed & Local SEO India | Sathish G",
    description:
      "Monthly website maintenance, speed optimization, Flutter app updates & Karur/Coimbatore local SEO directly with senior full-stack engineer Sathish G.",
    url: "https://www.sathishdev.in/services/maintenance-and-seo",
    siteName: "Sathish G",
    type: "website",
    images: [
      {
        url: "https://www.sathishdev.in/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Website Maintenance, Speed Optimization & Local SEO — Sathish G",
      },
    ],
  },
};

const faqs = [
  {
    q: "What is website maintenance cost per month in India?",
    a: "Ongoing website maintenance retainers typically start around ₹8,000–₹15,000/month for content/product updates, SSL/server uptime monitoring, backups, and security patches, and ₹20,000–₹40,000/month for active feature development, Core Web Vitals speed tuning, and technical SEO improvements.",
  },
  {
    q: "Can you redesign a slow WordPress or static site into Next.js?",
    a: "Yes. Website redesign and migration into server-rendered Next.js eliminates slow page-builder scripts, raises Lighthouse speed and accessibility scores, preserves existing URLs with clean 301 redirects, and includes structured JSON-LD schema so Google ranks your pages higher.",
  },
  {
    q: "What do your local SEO & AI SEO services in Karur and Coimbatore cover?",
    a: "Technical SEO fixes (sitemaps, canonicals, structured JSON-LD, Core Web Vitals, 404 cleanup), Google Search Console indexing workflows, AI search readiness (llms.txt + answer-first page blocks + FAQ schema), and Google Business Profile optimization.",
  },
  {
    q: "Do you also provide Flutter mobile app maintenance and Play Store updates?",
    a: "Yes. I handle Flutter SDK upgrades, Android target-API policy updates, Apple App Store review compliance, crash fixes, and backend API security hardening for existing production apps.",
  },
];

export default function MaintenanceAndSeoServicePage() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "Website Maintenance, Speed Optimization & Local SEO India",
              "serviceType": "Web Maintenance, Redesign & Technical SEO Engineering",
              "description":
                "Website maintenance services, Next.js speed optimization, Flutter app maintenance, and technical/local AI SEO across Karur, Coimbatore, Tamil Nadu, and India.",
              "provider": {
                "@type": "Person",
                "name": "Sathish G",
                "url": "https://www.sathishdev.in",
              },
              "areaServed": [
                { "@type": "City", "name": "Karur" },
                { "@type": "City", "name": "Coimbatore" },
                { "@type": "City", "name": "Tiruppur" },
                { "@type": "Country", "name": "India" },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              "name": "Website Maintenance, Speed & Local SEO India | Sathish G",
              "url": "https://www.sathishdev.in/services/maintenance-and-seo",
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
                { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.sathishdev.in/services" },
                { "@type": "ListItem", "position": 3, "name": "Maintenance & SEO", "item": "https://www.sathishdev.in/services/maintenance-and-seo" },
              ],
            },
          ]),
        }}
      />

      <div className={styles.container}>
        <div className={styles.backLinkWrap}>
          <Link href="/services" className={styles.backLink}>
            <span className={styles.backIcon}>&larr;</span>
            <span className={styles.backText}>Back to Services</span>
          </Link>
        </div>

        <section className={styles.hero}>
          <span className={styles.badge}>MAINTENANCE, REDESIGN, SPEED &amp; LOCAL SEO</span>
          <h1 className={styles.title}>Website Maintenance, Speed Optimization &amp; Local SEO Services</h1>
          <p className={styles.lead}>
            Keep your business website, backend APIs, and Flutter mobile apps fast, secure, and ranking on Google. Transparent monthly maintenance retainers, website redesign services in India, Core Web Vitals optimization, and technical SEO for Karur, Coimbatore, and pan-India businesses.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>What Is Included in Maintenance &amp; Growth Support</h2>
          <div className={styles.grid}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Website Maintenance &amp; Security Hardening</h3>
              <p className={styles.cardDesc}>
                Monthly backups, SSL &amp; security headers, dependency updates, broken link / 404 monitoring, contact form reliability checks, and server uptime alerts on Vercel or AWS EC2.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Website Redesign &amp; Speed Optimization</h3>
              <p className={styles.cardDesc}>
                Upgrade slow sites into fast Next.js builds: WebP/AVIF media conversion, LCP hero optimization, clean responsive mobile layouts, and WCAG AA accessibility compliance.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Local SEO &amp; AI SEO (Karur &amp; Coimbatore)</h3>
              <p className={styles.cardDesc}>
                Structured JSON-LD (`LocalBusiness`/`Service`/`FAQPage`), Google Search Console 404 &amp; sitemap cleanup, Chrome buyer keyword mapping, and `llms.txt` visibility for AI search.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Flutter App &amp; API Maintenance</h3>
              <p className={styles.cardDesc}>
                Play Store API target upgrades, iOS build maintenance, bug fixes, PostgreSQL query tuning, and{" "}
                <Link href="/nodejs-developer" style={{ color: "#a3e635", textDecoration: "underline" }}>
                  Node.js API optimization
                </Link>{" "}
                without hiring full-time IT staff.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Monthly Maintenance &amp; Redesign Plans (India)</h2>
          <div style={{ overflowX: "auto", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.94rem" }}>
              <thead>
                <tr style={{ background: "rgba(163, 230, 53, 0.1)", color: "#a3e635", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
                  <th style={{ padding: "0.95rem 1rem" }}>Support Tier</th>
                  <th style={{ padding: "0.95rem 1rem" }}>Typical Cost (INR)</th>
                  <th style={{ padding: "0.95rem 1rem" }}>What You Get</th>
                </tr>
              </thead>
              <tbody style={{ color: "#e4e4e7" }}>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>Essential Care Retainer</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a3e635", fontWeight: 700 }}>₹8,000 – ₹15,000 / mo</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>Uptime checks, SSL/security patches, small content &amp; form updates, monthly backups</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>Growth SEO + Speed Retainer</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a3e635", fontWeight: 700 }}>₹18,000 – ₹35,000 / mo</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>GSC indexing optimization, new SEO landing/blog pages, Core Web Vitals &amp; AI schema tuning</td>
                </tr>
                <tr>
                  <td style={{ padding: "0.9rem 1rem", fontWeight: 600 }}>One-Time Website Redesign / Audit</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a3e635", fontWeight: 700 }}>₹20,000 – ₹45,000</td>
                  <td style={{ padding: "0.9rem 1rem", color: "#a1a1aa" }}>Full Next.js rebuild, 301 redirect preservation, WCAG accessibility &amp; mobile speed fix</td>
                </tr>
              </tbody>
            </table>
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
          title="Related Web, SEO &amp; Engineering Pages"
          items={[
            {
              title: "App & Website Cost Estimator (India)",
              description: "Calculate build budgets for new websites, redesigns, mobile apps, ERP, and AI systems.",
              href: "/pricing",
            },
            {
              title: "Web Designer in Karur",
              description: "Business websites, e-commerce catalogs, and local SEO for Karur companies from ₹20,000.",
              href: "/web-developer-karur",
            },
            {
              title: "Web Developer in Coimbatore",
              description: "Fast Next.js websites, B2B portals & SEO dashboards for Coimbatore businesses.",
              href: "/web-developer-coimbatore",
            },
          ]}
        />

        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>Fix Slow Pages, Broken Links &amp; Missing Rankings</h2>
          <p style={{ color: "#d4d4d8", maxWidth: "600px", margin: "0 auto 1.5rem" }}>
            Send your website URL or app link for a practical speed, SEO, and maintenance check within 24 hours.
          </p>
          <Link href="/contact" className={styles.ctaBtn}>
            Request Site Audit &amp; Maintenance Plan &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
