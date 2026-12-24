import type { Metadata } from "next";
import Link from "next/link";
import styles from "../hire-flutter-developer/page.module.css";
import AnimeReveal from "../../components/AnimeReveal";

export const metadata: Metadata = {
  title: "Hire Dedicated Freelance Flutter Developer India | Sathish G",
  description:
    "Hire a freelance Flutter app developer in India or remote (USD/INR). Live Google Play apps, Node.js APIs & 4–8 wk MVPs from ₹45,000. 100% code ownership.",
  alternates: {
    canonical: "https://www.sathishdev.in/freelance-flutter-developer",
  },
  openGraph: {
    title: "Hire Dedicated Freelance Flutter Developer India | Sathish G",
    description:
      "Hire a freelance Flutter app developer in India or remote (USD/INR). Live Google Play apps, Node.js APIs & 4–8 wk MVPs from ₹45,000. 100% code ownership.",
    url: "https://www.sathishdev.in/freelance-flutter-developer",
    siteName: "Sathish G",
    type: "website",
    images: [
      {
        url: "https://www.sathishdev.in/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Sathish G — Freelance Flutter Developer",
      },
    ],
  },
};

const faqs = [
  {
    q: "Why hire a freelance Flutter developer over an agency?",
    a: "Hiring a freelance Flutter developer gives you 100% direct contact with the senior engineer coding your product. Agencies charge high administrative markups, delegate work to junior developers, and impose rigid communication protocols. Freelancers deliver higher code ownership, faster iteration, and 40-60% cost savings.",
  },
  {
    q: "What engagement models do you offer for freelance projects?",
    a: "I offer three flexible models: Fixed-Price Project-Based (ideal for defined MVPs with set deliverables), Monthly Retainer/Contract (for ongoing app development and feature expansion), and Hourly Consulting (for code reviews, bug fixes, or architecture audits).",
  },
  {
    q: "Do I get full ownership of the source code?",
    a: "Yes. 100% of the IP, Git repositories, API access credentials, design assets, and cloud environment credentials belong to you upon milestone payment completion. Clean Dart code is handed over cleanly documented.",
  },
  {
    q: "Can you build both the mobile app and the backend infrastructure?",
    a: "Yes! Unlike front-end-only developers, I am a full-stack engineer. I build your cross-platform Flutter app alongside custom Node.js REST microservices, Prisma/PostgreSQL databases, Socket.io real-time servers, and AWS Docker cloud hosting.",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Scope Definition",
    desc: "We analyze your project goals, technical constraints, target platform features (iOS/Android), and wireframes to map an exact milestone roadmap.",
  },
  {
    step: "02",
    title: "Figma UI to Flutter Code",
    desc: "Translating your design system into responsive 60fps Flutter widgets with pixel-perfect attention to detail and clean component modularity.",
  },
  {
    step: "03",
    title: "Backend API Integration",
    desc: "Connecting state management layers (BLoC / Provider) to custom Node.js APIs, Firebase authentication, payment processors, and real-time sockets.",
  },
  {
    step: "04",
    title: "Testing & Performance Optimization",
    desc: "Rigorous QA testing across multiple physical device sizes, fixing memory leaks, optimizing image caching, and tuning API response times below 100ms.",
  },
  {
    step: "05",
    title: "Store Submission & Launch",
    desc: "Configuring Apple Developer & Google Play Console accounts, managing certificates, uploading release builds, and monitoring store approvals.",
  },
  {
    step: "06",
    title: "Post-Launch Handoff & Support",
    desc: "Handing over repository access, system documentation, environment variables, and offering ongoing post-launch maintenance packages.",
  },
];

export default function FreelanceFlutterDeveloper() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "Sathish G — Freelance Flutter Developer",
              "image": "https://www.sathishdev.in/sathish.png",
              "url": "https://www.sathishdev.in/freelance-flutter-developer",
              "telephone": "+91-7868031207",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Coimbatore",
                "addressRegion": "Tamil Nadu",
                "addressCountry": "IN"
              },
              "priceRange": "$$",
              "knowsAbout": ["Freelance Mobile Apps", "Flutter", "MVP Development", "Node.js", "Firebase", "AWS"]
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqs.map((f) => ({
                "@type": "Question",
                "name": f.q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": f.a,
                },
              }))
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
                  "name": "Freelance Flutter Developer",
                  "item": "https://www.sathishdev.in/freelance-flutter-developer"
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

        <div className={styles.badge}>FREELANCE &amp; CONTRACT SPECIALIST</div>

        <AnimeReveal direction="fade" duration={800}>
          <h1 className={styles.title}>FREELANCE FLUTTER &amp; MOBILE APP DEVELOPER IN INDIA</h1>
        </AnimeReveal>

        <p className={styles.subtitle}>
          Looking to hire a reliable mobile app developer in India (Bengaluru, Mumbai, Delhi, Hyderabad, Chennai, or Coimbatore) or remote worldwide? I help startups and growing businesses ship high-performance Android &amp; iOS Flutter apps with transparent{" "}
          <Link href="/pricing" style={{ color: "#a3e635", textDecoration: "underline" }}>India app development pricing</Link>
          {" "}and optional{" "}
          <Link href="/services/ai-automation" style={{ color: "#a3e635", textDecoration: "underline" }}>AI chatbot &amp; WhatsApp automation</Link>.
        </p>

        <div className={styles.ctaGrid}>
          <Link href="/contact" className={styles.primaryBtn}>
            Discuss Your Flutter Project &rarr;
          </Link>
          <a
            href="https://play.google.com/store/apps/dev?id=6517030172709793171&hl=en_IN"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryBtn}
          >
            View Google Play Apps
          </a>
          <a
            href="/Sathish_G_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryBtn}
          >
            Download Resume
          </a>
        </div>

        {/* Verifiable Proof Banner */}
        <div style={{
          background: "rgba(255, 255, 255, 0.03)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: "12px",
          padding: "1.25rem",
          marginTop: "1.5rem",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem"
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
              <span style={{ color: "#a3e635", fontSize: "1.1rem" }}>✓</span>
              <strong style={{ color: "#fff", fontSize: "1rem" }}>Verified Google Play Store Developer</strong>
            </div>
            <p style={{ color: "#a1a1aa", fontSize: "0.88rem", margin: 0 }}>
              Live production Flutter apps published with offline SQLite billing, real-time tracking, and sub-second performance.
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <a
              href="https://play.google.com/store/apps/dev?id=6517030172709793171&hl=en_IN"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                padding: "0.5rem 1rem",
                borderRadius: "6px",
                color: "#fff",
                fontSize: "0.85rem",
                fontWeight: "600",
                textDecoration: "none"
              }}
            >
              <span>Google Play Profile &rarr;</span>
            </a>
            <a
              href="https://wa.me/917868031207?text=Hi%20Sathish,%20I%20would%20like%20to%20discuss%20a%20Flutter%20app%20project"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                background: "#25D366",
                padding: "0.5rem 1rem",
                borderRadius: "6px",
                color: "#000",
                fontSize: "0.85rem",
                fontWeight: "700",
                textDecoration: "none"
              }}
            >
              <span>WhatsApp Estimate &rarr;</span>
            </a>
          </div>
        </div>

        {/* 1. Why Hire a Freelance Flutter Developer? */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Why Hire a Freelance Flutter Developer?</h2>
          <div className={styles.contentBlock}>
            <p>
              Building a mobile product requires speed, technical adaptability, and efficient budget allocation. When you hire an independent <strong>freelance Flutter developer</strong>, you bypass non-technical agency overhead, eliminate miscommunication, and work directly with an engineer who takes personal pride in product execution.
            </p>
            <p style={{ marginTop: "1rem" }}>
              Flutter allows startups to target both Android and iOS platforms simultaneously from a unified Dart codebase. This halves development timelines, cuts initial MVP costs, and ensures feature parity across mobile platforms without compromising on native 60fps performance or device hardware capabilities.
            </p>
          </div>

          <div className={styles.gridTwo} style={{ marginTop: "2rem" }}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Direct Senior Collaboration</h3>
              <p className={styles.cardDesc}>
                Speak directly with the software engineer building your app. Get real-time answers, quick architectural advice, and daily Git commits.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Fast 4–8 Week MVP Launches</h3>
              <p className={styles.cardDesc}>
                Engineered for speed to market. Launch a sleek, investor-ready mobile product quickly to validate user demand and secure early traction.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Booking, Food Delivery &amp; Grocery Apps</h3>
              <p className={styles.cardDesc}>
                Proven production architectures for multi-app food delivery, grocery delivery, e-commerce catalogs, LMS academies, and real-time booking apps — with{" "}
                <Link href="/pricing" style={{ color: "#a3e635", textDecoration: "underline" }}>transparent app development costs in India</Link>.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Zero Agency Overhead</h3>
              <p className={styles.cardDesc}>
                Hire a dedicated Flutter mobile app developer directly — pay strictly for engineering sprints and launched Android/iOS builds, not account managers or agency markups.
              </p>
            </div>
          </div>
        </section>

        {/* 2. My Engagement Models */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>My Engagement Models</h2>
          <p className={styles.subtitle} style={{ marginBottom: "1.5rem" }}>
            Transparent contract options tailored to your project stage, team structure, and budget scope.
          </p>

          <div className={styles.gridTwo}>
            <div className={styles.card} style={{ border: "1px solid rgba(163, 230, 53, 0.3)" }}>
              <div style={{ color: "#a3e635", fontSize: "0.8rem", fontWeight: "700", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                RECOMMENDED FOR STARTUPS
              </div>
              <h3 className={styles.cardTitle}>1. Fixed-Price MVP Project</h3>
              <p className={styles.cardDesc}>
                Best for early-stage founders with a clear scope or Figma prototype. We define fixed milestones, timelines, and deliverables upfront with clear progress payouts.
              </p>
            </div>

            <div className={styles.card}>
              <div style={{ color: "#a1a1aa", fontSize: "0.8rem", fontWeight: "700", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                FOR GROWING PRODUCTS
              </div>
              <h3 className={styles.cardTitle}>2. Monthly Contract / Retainer</h3>
              <p className={styles.cardDesc}>
                Best for established apps requiring continuous feature iteration, bug fixing, performance tuning, and dedicated full-time or part-time weekly engineering hours.
              </p>
            </div>

            <div className={styles.card}>
              <div style={{ color: "#a1a1aa", fontSize: "0.8rem", fontWeight: "700", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                FOR SPECIFIC NEEDS
              </div>
              <h3 className={styles.cardTitle}>3. Hourly Technical Consulting</h3>
              <p className={styles.cardDesc}>
                Best for code audits, legacy Flutter refactoring, state management redesign (BLoC/Provider migration), third-party API integration, or App Store troubleshooting.
              </p>
            </div>

            <div className={styles.card}>
              <div style={{ color: "#a3e635", fontSize: "0.8rem", fontWeight: "700", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                ALL MODELS INCLUDE
              </div>
              <h3 className={styles.cardTitle}>Complete Transparency</h3>
              <p className={styles.cardDesc}>
                Daily async video updates, active Slack/WhatsApp communication, weekly progress demos, and clear time-tracking logs.
              </p>
            </div>
          </div>
        </section>

        {/* Fixed-Scope MVP Milestone Breakdown & Verified Live Proof */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Fixed-Scope MVP Milestone Breakdown (4–8 Weeks)</h2>
          <div className={styles.gridTwo} style={{ marginTop: "1.25rem" }}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Week 1–2: Architecture &amp; Core Flows</h3>
              <p className={styles.cardDesc}>
                PostgreSQL/Node.js API schema, authentication, navigation shell, and primary user screens committed daily to your GitHub repo.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Week 3–6: Integrations &amp; Store Release</h3>
              <p className={styles.cardDesc}>
                Razorpay/Stripe payments, push notifications, offline SQLite caching, internal APK/TestFlight builds, and Google Play / App Store submission.
              </p>
            </div>
          </div>
          <div style={{ marginTop: "1.25rem", padding: "1rem 1.25rem", borderRadius: "10px", border: "1px solid rgba(163, 230, 53, 0.25)", background: "rgba(163, 230, 53, 0.05)", display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: "0.95rem", color: "#e4e4e7" }}>
              <strong style={{ color: "#a3e635" }}>Verified Live Production Apps:</strong> Shipped on Google Play &amp; GitHub — inspect live builds before you hire.
            </span>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <a href="https://play.google.com/store/apps/dev?id=6517030172709793171&hl=en_IN" target="_blank" rel="noopener noreferrer" style={{ color: "#a3e635", textDecoration: "underline", fontSize: "0.9rem" }}>
                Google Play Console &rarr;
              </a>
              <a href="https://github.com/Sathish4439" target="_blank" rel="noopener noreferrer" style={{ color: "#a3e635", textDecoration: "underline", fontSize: "0.9rem" }}>
                GitHub (@Sathish4439) &rarr;
              </a>
            </div>
          </div>
        </section>

        {/* Global Remote Readiness */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Global Remote Readiness (US, UK, EU, UAE &amp; Singapore)</h2>
          <p className={styles.subtitle} style={{ marginBottom: "1.25rem" }}>
            Working with overseas founders and product teams via daily timezone overlap, async Loom/Linear/Slack updates, and international billing.
          </p>
          <div style={{ overflowX: "auto", marginBottom: "1.5rem" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.92rem", background: "rgba(255,255,255,0.02)" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.18)", textAlign: "left" }}>
                  <th style={{ padding: "0.75rem" }}>Client Region</th>
                  <th style={{ padding: "0.75rem" }}>Daily Overlap (IST)</th>
                  <th style={{ padding: "0.75rem" }}>Collaboration &amp; Billing</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <td style={{ padding: "0.75rem" }}>US East (EST / EDT)</td>
                  <td style={{ padding: "0.75rem" }}>3–4 hrs (6:30 PM–10:30 PM IST)</td>
                  <td style={{ padding: "0.75rem" }}>Slack, Linear/Jira, Loom demos, GitHub PRs</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <td style={{ padding: "0.75rem" }}>UK &amp; Europe (GMT / CET)</td>
                  <td style={{ padding: "0.75rem" }}>4–5 hrs (1:30 PM–7:00 PM IST)</td>
                  <td style={{ padding: "0.75rem" }}>USD / EUR / GBP via Wise, Stripe, or SWIFT</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <td style={{ padding: "0.75rem" }}>UAE &amp; Middle East (GST)</td>
                  <td style={{ padding: "0.75rem" }}>7+ hrs full-day overlap</td>
                  <td style={{ padding: "0.75rem" }}>Mutual NDA &amp; Work-for-Hire IP Assignment</td>
                </tr>
                <tr>
                  <td style={{ padding: "0.75rem" }}>Singapore &amp; APAC (SGT)</td>
                  <td style={{ padding: "0.75rem" }}>6+ hrs full-day overlap</td>
                  <td style={{ padding: "0.75rem" }}>Fixed-scope milestones or weekly retainers</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 3. Full-Stack Capability: Flutter + Node.js + AWS */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Full-Stack Capability: Flutter + Node.js + AWS</h2>
          <div className={styles.contentBlock}>
            <p>
              Most freelance developers only handle front-end mobile widgets, forcing founders to hire a separate backend developer. As a <strong>full-stack Flutter engineer</strong>, I build both ends of your application stack seamlessly:
            </p>
            <ul style={{ listStyle: "disc", paddingLeft: "1.5rem", marginTop: "1rem", lineHeight: "1.8", color: "#a1a1aa" }}>
              <li><strong style={{ color: "#fff" }}>Mobile Frontend:</strong> Cross-platform Flutter client with pixel-perfect UI widgets, native isolates, and BLoC architecture.</li>
              <li><strong style={{ color: "#fff" }}>Backend REST Microservices:</strong> High-speed Node.js backends built with Express, TypeScript, Prisma ORM, and PostgreSQL.</li>
              <li><strong style={{ color: "#fff" }}>Real-Time &amp; Cloud:</strong> Socket.io real-time streaming, Firebase push notifications, and AWS EC2 Docker deployments with Nginx SSL.</li>
            </ul>
          </div>
        </section>

        {/* 4. Projects I Have Built as a Freelancer */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Projects I Have Built as a Freelancer</h2>
          <div className={styles.gridTwo} style={{ marginTop: "1.5rem" }}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Judah Food Delivery Ecosystem</h3>
              <p className={styles.cardDesc}>
                Multi-app ecosystem featuring real-time Socket.io GPS tracking, restaurant portal, and automated driver dispatching.
              </p>
              <Link href="/work/judah-food-delivery" style={{ color: "#a3e635", fontSize: "0.9rem", fontWeight: "600", marginTop: "0.75rem", display: "inline-block" }}>
                Read Case Study &rarr;
              </Link>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Mayiliragu Academy LMS</h3>
              <p className={styles.cardDesc}>
                Enterprise learning management app serving 1,000+ active learners with video streaming, quizzes, and Node.js backend.
              </p>
              <Link href="/work/mayiliragu-academy" style={{ color: "#a3e635", fontSize: "0.9rem", fontWeight: "600", marginTop: "0.75rem", display: "inline-block" }}>
                Read Case Study &rarr;
              </Link>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Premium Parts ERP</h3>
              <p className={styles.cardDesc}>
                Offline-first Flutter ERP with SQLite synchronization, geo-fenced attendance, and automated commission calculations.
              </p>
              <Link href="/work/premium-parts" style={{ color: "#a3e635", fontSize: "0.9rem", fontWeight: "600", marginTop: "0.75rem", display: "inline-block" }}>
                Read Case Study &rarr;
              </Link>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Akirva Rider Logistics</h3>
              <p className={styles.cardDesc}>
                Background GPS location tracking isolate with adaptive distance filters for delivery partner fleet management.
              </p>
              <Link href="/work/akirva-rider" style={{ color: "#a3e635", fontSize: "0.9rem", fontWeight: "600", marginTop: "0.75rem", display: "inline-block" }}>
                Read Case Study &rarr;
              </Link>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Virtual 2 Live (5,000+ Users)</h3>
              <p className={styles.cardDesc}>
                AI-powered VR 360 shopping and virtual trial room app built with Flutter &amp; Node.js microservices.
              </p>
              <Link href="/work/virtual-2-live" style={{ color: "#a3e635", fontSize: "0.9rem", fontWeight: "600", marginTop: "0.75rem", display: "inline-block" }}>
                Read Case Study &rarr;
              </Link>
            </div>
          </div>
        </section>

        {/* 5. My Process */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>My 6-Step Development Process</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem", marginTop: "1.5rem" }}>
            {processSteps.map((p) => (
              <div key={p.step} className={styles.card} style={{ padding: "1.5rem" }}>
                <div style={{ color: "#a3e635", fontFamily: "var(--font-heading)", fontSize: "1.75rem", fontWeight: "700", marginBottom: "0.5rem" }}>
                  {p.step}
                </div>
                <h3 className={styles.cardTitle} style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                  {p.title}
                </h3>
                <p className={styles.cardDesc} style={{ fontSize: "0.9rem", lineHeight: "1.6" }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5.5 Direct Hire vs Marketplaces / Agencies */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Direct Freelance Hire vs. Marketplaces &amp; Agencies</h2>
          <div style={{ overflowX: "auto", marginTop: "1.25rem" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.95rem", color: "#d4d4d8" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(163,230,53,0.4)", color: "#a3e635" }}>
                  <th style={{ padding: "0.85rem" }}>Criteria</th>
                  <th style={{ padding: "0.85rem" }}>Hire Sathish G Directly</th>
                  <th style={{ padding: "0.85rem" }}>Freelance Marketplaces</th>
                  <th style={{ padding: "0.85rem" }}>Software Agencies</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <td style={{ padding: "0.85rem", fontWeight: 600, color: "#fff" }}>Engineer Access</td>
                  <td style={{ padding: "0.85rem" }}>Direct 1-on-1 with the senior developer</td>
                  <td style={{ padding: "0.85rem" }}>Varies; high vetting overhead</td>
                  <td style={{ padding: "0.85rem" }}>Filtered through account managers</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <td style={{ padding: "0.85rem", fontWeight: 600, color: "#fff" }}>Extra Fees / Markup</td>
                  <td style={{ padding: "0.85rem" }}>0% platform or agency fee</td>
                  <td style={{ padding: "0.85rem" }}>10% – 25% marketplace fees</td>
                  <td style={{ padding: "0.85rem" }}>40% – 60% management overhead</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <td style={{ padding: "0.85rem", fontWeight: 600, color: "#fff" }}>Backend &amp; Cloud</td>
                  <td style={{ padding: "0.85rem" }}>Included (Node.js, PostgreSQL, AWS)</td>
                  <td style={{ padding: "0.85rem" }}>Often requires hiring a second dev</td>
                  <td style={{ padding: "0.85rem" }}>Billed as separate team roles</td>
                </tr>
                <tr>
                  <td style={{ padding: "0.85rem", fontWeight: 600, color: "#fff" }}>Code Ownership</td>
                  <td style={{ padding: "0.85rem" }}>100% yours from day one (GitHub)</td>
                  <td style={{ padding: "0.85rem" }}>Varies by contract</td>
                  <td style={{ padding: "0.85rem" }}>Often locked until final invoice</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Frequently Asked Questions */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem", marginTop: "1.5rem" }}>
            {faqs.map((f, i) => (
              <div key={i} className={styles.card} style={{ padding: "1.5rem" }}>
                <h3 className={styles.cardTitle} style={{ fontSize: "1.1rem", color: "#a3e635", marginBottom: "0.5rem" }}>
                  {f.q}
                </h3>
                <p className={styles.cardDesc} style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Ready to Build Your Mobile App?</h2>
          <p className={styles.subtitle}>
            Let&apos;s discuss your app concept, technical scope, and project timeline. You can also read my{" "}
            <Link href="/blogs/flutter-performance-optimization" style={{ color: "#a3e635", textDecoration: "underline" }}>
              Flutter Performance Optimization Guide
            </Link>{" "}
            or explore the{" "}
            <Link href="/work/myshop-pos" style={{ color: "#a3e635", textDecoration: "underline" }}>
              MyShop POS Case Study
            </Link>.
          </p>
          <div className={styles.ctaGrid} style={{ marginTop: "1.5rem" }}>
            <Link href="/contact" className={styles.primaryBtn}>
              Start Your Project &rarr;
            </Link>
            <a href="mailto:sathishg.dev@gmail.com" className={styles.secondaryBtn}>
              Email sathishg.dev@gmail.com
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
