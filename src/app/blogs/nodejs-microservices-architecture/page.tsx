import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Node.js Microservices with Express & Prisma | Sathish G",
  description:
    "Architectural blueprint for building scalable Node.js microservices with Express, Prisma ORM, PostgreSQL, and Redis caching.",
  alternates: {
    canonical: "https://www.sathishdev.in/blogs/nodejs-microservices-architecture",
  },
  openGraph: {
    title: "Node.js Microservices with Express & Prisma | Sathish G",
    description: "Node.js microservices architecture guide — Prisma ORM, PostgreSQL, Redis, and Express API routing.",
    url: "https://www.sathishdev.in/blogs/nodejs-microservices-architecture",
    siteName: "Sathish G",
    type: "article",
    images: [
      {
        url: "https://www.sathishdev.in/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Node.js Microservices Architecture with Express & Prisma",
      },
    ],
  },
};

export default function NodeJsMicroservicesBlog() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Building Scalable Node.js Microservices with Express & Prisma",
            "description": "Architectural guide for building scalable Node.js microservices with Prisma ORM.",
            "author": {
              "@type": "Person",
              "name": "Sathish G",
              "url": "https://www.sathishdev.in"
            },
            "publisher": {
              "@type": "Person",
              "name": "Sathish G",
              "url": "https://www.sathishdev.in"
            },
            "datePublished": "2026-08-01",
            "url": "https://www.sathishdev.in/blogs/nodejs-microservices-architecture"
          })
        }}
      />

      <div className={styles.container}>
        <div className={styles.backLinkWrap}>
          <Link href="/blogs" className={styles.backLink}>
            <span className={styles.backIcon}>&larr;</span>
            <span className={styles.backText}>Back to Blogs</span>
          </Link>
        </div>

        <div className={styles.badge}>BACKEND ARCHITECTURE</div>
        <h1 className={styles.title}>BUILDING SCALABLE NODE.JS MICROSERVICES WITH EXPRESS &amp; PRISMA</h1>

        <div className={styles.metaRow}>
          <span>Published: Aug 2026</span>
          <span>•</span>
          <span>9 min read</span>
          <span>•</span>
          <span>By Sathish G</span>
        </div>

        <article className={styles.articleBody}>
          <div style={{ background: "rgba(163, 230, 53, 0.06)", border: "1px solid rgba(163, 230, 53, 0.25)", borderRadius: "10px", padding: "1rem 1.25rem", marginBottom: "1.5rem" }}>
            <strong style={{ color: "#a3e635" }}>Quick Answer:</strong>{" "}
            Split Node.js backends by business domain (Auth, Catalog, Billing) rather than technical layer, keep type-safe boundaries with Prisma ORM, and use Redis/BullMQ queues for async jobs—ideal for{" "}
            <Link href="/services/saas-development" style={{ color: "#a3e635", textDecoration: "underline" }}>scalable multi-tenant SaaS platforms</Link>{" "}
            and{" "}
            <Link href="/nodejs-developer" style={{ color: "#a3e635", textDecoration: "underline" }}>high-concurrency Node.js APIs</Link>.
          </div>

          <p>
            As software applications expand, monolithic backends often suffer from tight coupling, slow build cycles, and database connection bottlenecks. Breaking backend functionality into modular Node.js microservices improves team agility and system resilience.
          </p>

          <h2>1. Monolith vs. Domain Microservices (Comparison)</h2>
          <div style={{ overflowX: "auto", margin: "1rem 0 1.5rem" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.92rem" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.2)", textAlign: "left" }}>
                  <th style={{ padding: "0.65rem" }}>Dimension</th>
                  <th style={{ padding: "0.65rem" }}>Modular Node.js Monolith</th>
                  <th style={{ padding: "0.65rem" }}>Domain Microservices</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <td style={{ padding: "0.65rem" }}>Best Stage</td>
                  <td style={{ padding: "0.65rem" }}>Seed MVPs &amp; 1–4 engineers</td>
                  <td style={{ padding: "0.65rem" }}>High-throughput queues &amp; isolated scaling</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <td style={{ padding: "0.65rem" }}>Data Layer</td>
                  <td style={{ padding: "0.65rem" }}>Single PostgreSQL + Prisma schema</td>
                  <td style={{ padding: "0.65rem" }}>Isolated schemas / read replicas + Redis</td>
                </tr>
                <tr>
                  <td style={{ padding: "0.65rem" }}>Deployment</td>
                  <td style={{ padding: "0.65rem" }}>Single Docker container</td>
                  <td style={{ padding: "0.65rem" }}>Multi-container Docker + Nginx / ECS</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>2. Domain-Driven Service Decomposition</h2>
          <p>
            Rather than splitting services arbitrarily by technical layer, split services by business domain boundaries:
          </p>
          <p>
            - <strong>Auth Service:</strong> JWT issuance, OAuth integration, and user session management.
          </p>
          <p>
            - <strong>Catalog Service:</strong> Product listings, inventory state, and category filtering powered by Redis read caches.
          </p>
          <p>
            - <strong>Payment &amp; Order Service:</strong> Webhook listeners, Stripe/Razorpay payouts, and transaction logging.
          </p>

          <h2>3. Type-Safe Database Queries with Prisma ORM</h2>
          <p>
            Using Prisma ORM ensures compile-time type safety across your Express endpoints. Here is a pattern for querying PostgreSQL cleanly with relations:
          </p>
          <pre>{`import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function getUserOrders(userId: string) {
  return await prisma.order.findMany({
    where: { userId },
    include: { items: true },
    orderBy: { createdAt: 'desc' },
  });
}`}</pre>

          <h2>4. Inter-Service Communication &amp; Resilience</h2>
          <p>
            For synchronous requests between microservices, use lightweight HTTP client instances with exponential backoff retries. For asynchronous event-driven updates (such as order confirmation emails), publish events via RabbitMQ or Redis Pub/Sub channels. Learn how to ship these services in our{" "}
            <Link href="/blogs/devops-aws-docker-guide" style={{ color: "#a3e635", textDecoration: "underline" }}>Docker &amp; AWS EC2 deployment guide</Link>{" "}
            or{" "}
            <Link href="/blogs/realtime-delivery-tracking-nodejs-socketio" style={{ color: "#a3e635", textDecoration: "underline" }}>real-time Socket.io tracking architecture</Link>.
          </p>
        </article>

        <div style={{ background: "rgba(163, 230, 53, 0.06)", border: "1px solid rgba(163, 230, 53, 0.3)", borderRadius: "12px", padding: "1.25rem", margin: "2rem 0 1.5rem" }}>
          <strong style={{ color: "#a3e635", fontSize: "1.05rem" }}>Need a Scalable Node.js Backend or Custom Software?</strong>
          <p style={{ color: "#d4d4d8", fontSize: "0.95rem", lineHeight: "1.6", marginTop: "0.5rem" }}>
            Explore{" "}
            <Link href="/custom-software-development-coimbatore" style={{ color: "#a3e635", textDecoration: "underline" }}>Custom Software Development in Coimbatore</Link>,{" "}
            <Link href="/nodejs-developer" style={{ color: "#a3e635", textDecoration: "underline" }}>Node.js Backend Services</Link>, or{" "}
            <Link href="/contact" style={{ color: "#a3e635", textDecoration: "underline" }}>Discuss Your Project</Link>.
          </p>
        </div>
      </div>
    </main>
  );
}
