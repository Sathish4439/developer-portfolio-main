import type { Metadata } from "next";
import Link from "next/link";
import styles from "../hire-flutter-developer/page.module.css";
import AnimeReveal from "../../components/AnimeReveal";

export const metadata: Metadata = {
  title: "Node.js, Voice AI & Real-Time Backend Engineer | Sathish G",
  description:
    "Hire a remote Node.js backend engineer for scalable REST APIs, Twilio Voice AI WebSockets, BullMQ queues, PostgreSQL, Prisma, and Docker AWS deployments.",
  alternates: {
    canonical: "https://www.sathishdev.in/nodejs-developer",
  },
  openGraph: {
    title: "Node.js, Voice AI & Real-Time Backend Engineer | Sathish G",
    description:
      "Remote Node.js backend engineer specializing in real-time WebSockets, Voice AI, PostgreSQL, Prisma, and Docker cloud infrastructure.",
    url: "https://www.sathishdev.in/nodejs-developer",
    siteName: "Sathish G",
    type: "website",
    images: [
      {
        url: "https://www.sathishdev.in/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Sathish G — Node.js Backend Developer",
      },
    ],
  },
};

export default function NodejsDeveloper() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "Sathish G — Node.js Developer India",
              "image": "https://www.sathishdev.in/sathish.png",
              "url": "https://www.sathishdev.in/nodejs-developer",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Coimbatore",
                "addressRegion": "Tamil Nadu",
                "addressCountry": "IN"
              },
              "priceRange": "$$",
              "areaServed": ["Worldwide", "United States", "United Kingdom", "UAE", "Singapore", "India"],
              "knowsAbout": ["Node.js", "Express.js", "PostgreSQL", "Prisma ORM", "Docker", "REST APIs", "AWS"]
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://www.sathishdev.in"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Node.js Developer",
                  "item": "https://www.sathishdev.in/nodejs-developer"
                }
              ]
            }
          ])
        }}
      />

      <div className={styles.container}>
        <div className={styles.backLinkWrap}>
          <Link href="/" className={styles.backLink}>
            <span className={styles.backIcon}>&larr;</span>
            <span className={styles.backText}>Back to Home</span>
          </Link>
        </div>

        <div className={styles.badge}>BACKEND &amp; API ENGINEERING</div>

        <AnimeReveal direction="fade" duration={800}>
          <h1 className={styles.title}>NODE.JS, VOICE AI &amp; REAL-TIME BACKEND ENGINEER</h1>
        </AnimeReveal>

        <p className={styles.subtitle}>
          Building high-concurrency Node.js microservices, secure RESTful APIs, relational SQL schema migrations, real-time WebSocket channels, and containerized backend deployments.
        </p>

        <div className={styles.ctaGrid}>
          <Link href="/contact" className={styles.primaryBtn}>
            Hire Backend Engineer &rarr;
          </Link>
          <a
            href="/Sathish_G_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryBtn}
          >
            Download Resume
          </a>
        </div>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Backend Architecture &amp; Database Design</h2>
          <div className={styles.contentBlock}>
            <p>
              A fast mobile app or web platform requires a bulletproof backend. I engineer Node.js &amp; Express APIs optimized for query performance, structured with Prisma ORM and PostgreSQL databases, and secured with JWT authentication &amp; role-based access control (RBAC).
            </p>
          </div>

          <div className={styles.gridTwo}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Scalable API Endpoints</h3>
              <p className={styles.cardDesc}>
                Clean MVC / Layered architecture, request validation, middleware security headers, rate limiting, and automated error logging.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Real-Time &amp; Cloud Infra</h3>
              <p className={styles.cardDesc}>
                Socket.io real-time streaming for chat &amp; tracking, Docker containerization, Nginx reverse proxy setup, and AWS EC2 hosting.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>International SaaS, Voice AI &amp; Real-Time Backends</h2>
          <p className={styles.subtitle} style={{ marginBottom: "1.25rem" }}>
            Serving global SaaS founders across the US, UK, EU, UAE, and Singapore with Slack/Linear/Loom async workflows, USD invoicing (Wise/Stripe/SWIFT), and mutual NDA + IP ownership.
          </p>
          <div className={styles.gridTwo}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>VoiceVertick AI Telephony</h3>
              <p className={styles.cardDesc}>
                Sub-800ms autonomous Voice AI platform built with Node.js, Twilio Media Streams, WebSockets, Prisma, and per-second ledger billing.{" "}
                <Link href="/work/voice-vertick" style={{ color: "#a3e635", textDecoration: "underline" }}>Case Study &rarr;</Link>
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>FlatSMS Distributed Gateway</h3>
              <p className={styles.cardDesc}>
                High-throughput Node.js 22 WebSocket gateway with Redis/BullMQ queues, AES-256-GCM encryption, and HMAC-SHA256 webhooks.{" "}
                <Link href="/work/flatsms-sms-gateway" style={{ color: "#a3e635", textDecoration: "underline" }}>Case Study &rarr;</Link>
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Node.js Stack &amp; Tools</h2>
          <div className={styles.skillsList}>
            <span className={styles.skillBadge}>Node.js Runtime</span>
            <span className={styles.skillBadge}>Express.js</span>
            <span className={styles.skillBadge}>TypeScript</span>
            <span className={styles.skillBadge}>PostgreSQL</span>
            <span className={styles.skillBadge}>Prisma ORM</span>
            <span className={styles.skillBadge}>MongoDB</span>
            <span className={styles.skillBadge}>Redis Caching</span>
            <span className={styles.skillBadge}>Docker &amp; Nginx</span>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Need a Backend Engineer?</h2>
          <p className={styles.subtitle}>
            Let&apos;s build scalable, maintainable server architecture for your application.
          </p>
          <Link href="/contact" className={styles.primaryBtn}>
            Get in Touch &rarr;
          </Link>
        </section>
      </div>
    </main>
  );
}
