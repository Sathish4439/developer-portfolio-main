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

        {/* Quick Answer Overview */}
        <div style={{ background: "rgba(163, 230, 53, 0.05)", border: "1px solid rgba(163, 230, 53, 0.25)", borderRadius: "8px", padding: "1rem 1.25rem", marginBottom: "1.5rem", color: "#e4e4e7", lineHeight: "1.6", fontSize: "0.95rem" }}>
          <strong style={{ color: "#a3e635" }}>Overview: </strong>
          Sathish G engineers production Node.js + TypeScript backends, PostgreSQL (Prisma ORM) APIs, and{" "}
          <Link href="/services/saas-development" style={{ color: "#a3e635", textDecoration: "underline" }}>multi-tenant SaaS architectures</Link>{" "}
          for global teams—shipping sub-100ms endpoints, BullMQ queues, and Dockerized AWS EC2 infrastructure with 100% GitHub IP ownership.
        </div>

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
              A fast mobile app or web platform requires a bulletproof backend. I engineer Node.js &amp; Express APIs optimized for query performance, structured with Prisma ORM and PostgreSQL databases, and secured with JWT authentication &amp; role-based access control (RBAC) — powering SaaS platforms,{" "}
              <Link href="/services/ai-automation" style={{ color: "#a3e635", textDecoration: "underline" }}>Voice AI &amp; chatbot automations</Link>, and{" "}
              <Link href="/pricing" style={{ color: "#a3e635", textDecoration: "underline" }}>fixed-milestone startup builds</Link>.
            </p>
          </div>

          <div className={styles.gridTwo}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>REST API &amp; Razorpay Payment Integration</h3>
              <p className={styles.cardDesc}>
                Clean MVC / layered Node.js APIs, Razorpay &amp; Stripe payment gateway integrations, PostgreSQL optimization, rate limiting, and webhook verification. Read our{" "}
                <Link href="/blogs/nodejs-microservices-architecture" style={{ color: "#a3e635", textDecoration: "underline" }}>Node.js microservices guide &rarr;</Link>
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Real-Time &amp; Cloud Infra</h3>
              <p className={styles.cardDesc}>
                Socket.io real-time streaming for chat &amp; tracking, Docker containerization, Nginx reverse proxy setup, and AWS EC2 hosting. See{" "}
                <Link href="/blogs/devops-aws-docker-guide" style={{ color: "#a3e635", textDecoration: "underline" }}>AWS Docker deployment workflow &rarr;</Link>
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
                <Link href="/work/voice-vertick" style={{ color: "#a3e635", textDecoration: "underline" }}>Case Study</Link>{" "}
                &bull;{" "}
                <Link href="/blogs/voice-ai-telephony-twilio-nodejs" style={{ color: "#a3e635", textDecoration: "underline" }}>Architecture Post</Link>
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
          <h2 className={styles.sectionTitle}>Node.js Backend Engagement Tiers &amp; Deliverables</h2>
          <div style={{ overflowX: "auto", marginTop: "1.25rem" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.95rem", color: "#d4d4d8" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(163,230,53,0.4)", color: "#a3e635" }}>
                  <th style={{ padding: "0.85rem" }}>Backend Scope</th>
                  <th style={{ padding: "0.85rem" }}>Core Stack</th>
                  <th style={{ padding: "0.85rem" }}>Timeline</th>
                  <th style={{ padding: "0.85rem" }}>Key Deliverables</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <td style={{ padding: "0.85rem", fontWeight: 600, color: "#fff" }}>SaaS REST API &amp; Auth</td>
                  <td style={{ padding: "0.85rem" }}>Node.js, Express, PostgreSQL, Prisma</td>
                  <td style={{ padding: "0.85rem" }}>2 – 4 weeks</td>
                  <td style={{ padding: "0.85rem" }}>JWT/RBAC, Stripe/Razorpay webhooks, OpenAPI docs</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <td style={{ padding: "0.85rem", fontWeight: 600, color: "#fff" }}>Real-Time &amp; Voice AI Server</td>
                  <td style={{ padding: "0.85rem" }}>WebSockets, Socket.io, Redis, BullMQ</td>
                  <td style={{ padding: "0.85rem" }}>3 – 6 weeks</td>
                  <td style={{ padding: "0.85rem" }}>Bidirectional audio/GPS rooms &amp; job queues</td>
                </tr>
                <tr>
                  <td style={{ padding: "0.85rem", fontWeight: 600, color: "#fff" }}>AWS Docker Production Setup</td>
                  <td style={{ padding: "0.85rem" }}>Docker, Nginx, EC2, Certbot SSL</td>
                  <td style={{ padding: "0.85rem" }}>1 – 2 weeks</td>
                  <td style={{ padding: "0.85rem" }}>Multi-stage containers, CI/CD &amp; log alerts</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions: Hiring a Node.js Engineer</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginTop: "1.25rem" }}>
            <div className={styles.card} style={{ padding: "1.5rem" }}>
              <h3 className={styles.cardTitle} style={{ fontSize: "1.1rem", color: "#a3e635", marginBottom: "0.5rem" }}>
                Do you build both the Node.js API and the database schema?
              </h3>
              <p className={styles.cardDesc} style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>
                Yes. I design normalized PostgreSQL schemas with Prisma ORM migrations, Redis caching/BullMQ worker queues, and clean REST or WebSocket endpoints with 100% source code ownership in your GitHub organization.
              </p>
            </div>
            <div className={styles.card} style={{ padding: "1.5rem" }}>
              <h3 className={styles.cardTitle} style={{ fontSize: "1.1rem", color: "#a3e635", marginBottom: "0.5rem" }}>
                How do you handle remote timezone overlap and billing?
              </h3>
              <p className={styles.cardDesc} style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>
                I work async-first over Slack, Linear, and Loom with 3–4 hours of live overlap for US/UK/EU/UAE/SG teams, supporting USD/EUR/INR milestone or retainer billing under mutual NDA.
              </p>
            </div>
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
