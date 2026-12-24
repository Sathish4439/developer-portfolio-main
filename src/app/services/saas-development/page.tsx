import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";
import RelatedItems from "../../../components/RelatedItems";

export const metadata: Metadata = {
  title: "SaaS App Development in Coimbatore & Remote | Sathish G",
  description:
    "Custom multi-tenant SaaS development in Coimbatore & remote: Next.js, Node.js APIs, Razorpay/Stripe billing, RBAC auth, and AWS Docker hosting.",
  alternates: {
    canonical: "https://www.sathishdev.in/services/saas-development",
  },
  openGraph: {
    title: "SaaS App Development in Coimbatore & Remote | Sathish G",
    description:
      "End-to-end SaaS architecture development — multi-tenancy, Stripe/Razorpay billing, auth, RBAC, and scalable microservices.",
    url: "https://www.sathishdev.in/services/saas-development",
    siteName: "Sathish G",
    type: "website",
    images: [
      {
        url: "https://www.sathishdev.in/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "SaaS App Development — Sathish G",
      },
    ],
  },
};

export default function SaaSDevelopmentService() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "SaaS Platform Development",
              "serviceType": "Software-as-a-Service Application Engineering",
              "description": "Custom multi-tenant SaaS architecture engineering with subscription management, automated billing, role-based security, and cloud scalability.",
              "provider": {
                "@type": "Person",
                "name": "Sathish G",
                "url": "https://www.sathishdev.in"
              },
              "areaServed": [
                { "@type": "AdministrativeArea", "name": "Coimbatore" },
                { "@type": "AdministrativeArea", "name": "Tamil Nadu" },
                { "@type": "Country", "name": "India" }
              ]
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sathishdev.in" },
                { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.sathishdev.in/services" },
                { "@type": "ListItem", "position": 3, "name": "SaaS Development", "item": "https://www.sathishdev.in/services/saas-development" }
              ]
            }
          ])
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
          <span className={styles.badge}>B2B &amp; AI SAAS ARCHITECTURE SPECIALIST</span>
          <h1 className={styles.title}>B2B &amp; AI SaaS Platform Development in India</h1>
          <p className={styles.lead}>
            Launch and scale your SaaS MVP, custom CRM, or LMS product with a battle-tested architecture. I build multi-tenant SaaS platforms featuring Razorpay &amp; Stripe subscription billing, JWT/OAuth RBAC auth, AI workflow pipelines, and modular Node.js/PostgreSQL backends — check{" "}
            <Link href="/pricing" style={{ color: "#a3e635", textDecoration: "underline" }}>MVP &amp; SaaS development costs in India</Link>.
          </p>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Key Features of SaaS Platforms I Engineer</h2>
          <div className={styles.grid}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Multi-Tenant Architecture</h3>
              <p className={styles.cardDesc}>
                Strict tenant data isolation at the database level using Prisma ORM schemas to ensure security, compliance, and effortless scaling as subscriber volume grows.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Automated Subscription Billing</h3>
              <p className={styles.cardDesc}>
                Seamless integration with Stripe Subscriptions and Razorpay recurring payments, including automated webhooks for invoice generation, tier upgrades, and dunning management.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Custom CRM, LMS &amp; MVP Launch (4–8 Weeks)</h3>
              <p className={styles.cardDesc}>
                Ship focused B2B SaaS MVPs, learning management systems (proven at 1,000+ users), or custom CRM portals without bloated agency retainers, with 100% GitHub IP ownership.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          <div className={styles.faqItem}>
            <div className={styles.faqQ}>What stack do you use for SaaS products?</div>
            <div className={styles.faqA}>
              I typically build SaaS platforms with Next.js or React on the frontend, Node.js/Express on the backend, PostgreSQL database with Prisma ORM, and AWS EC2/S3 cloud infrastructure.
            </div>
          </div>
          <div className={styles.faqItem}>
            <div className={styles.faqQ}>Can existing mobile apps connect to the SaaS platform?</div>
            <div className={styles.faqA}>
              Yes! The Node.js backend API is architected to serve both the web dashboard and Flutter cross-platform mobile apps simultaneously from a unified API schema.
            </div>
          </div>
          <div className={styles.faqItem}>
            <div className={styles.faqQ}>Do you help deploy the SaaS product onto AWS?</div>
            <div className={styles.faqA}>
              Absolutely. I containerize the services with Docker, set up Nginx reverse proxying with SSL, configure PostgreSQL databases, and deploy the entire environment onto AWS EC2.
            </div>
          </div>
        </section>

        <RelatedItems
          title="Flagship SaaS Case Studies &amp; Architectures"
          items={[
            {
              title: "FlatSMS — Android Cellular SMS Gateway SaaS",
              description: "High-throughput cloud control plane and real-time WebSocket telecommunication gateway with BullMQ and Kotlin.",
              href: "/work/flatsms-sms-gateway",
            },
            {
              title: "VoiceVertick AI — Autonomous Voice Telephony",
              description: "Low-latency (<800ms) voice AI agent platform with Twilio Media Streams, Sarvam AI, and live billing ledgers.",
              href: "/work/voice-vertick",
            },
            {
              title: "Custom Software Development in Coimbatore",
              description: "Tailor-made software engineering, ERP architectures, and web application development for growing businesses.",
              href: "/custom-software-development-coimbatore",
            },
          ]}
        />

        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>Ready to Build Your SaaS Product?</h2>
          <p style={{ color: "#a1a1aa", maxWidth: "600px", margin: "0 auto 1.5rem" }}>
            Let&apos;s discuss your SaaS idea and design a scalable cloud architecture ready for monetization.
          </p>
          <Link href="/contact" className={styles.ctaBtn}>
            Build Your SaaS Platform &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
