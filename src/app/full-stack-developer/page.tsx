import type { Metadata } from "next";
import Link from "next/link";
import styles from "../hire-flutter-developer/page.module.css";
import AnimeReveal from "../../components/AnimeReveal";

export const metadata: Metadata = {
  title: "Full-Stack Flutter & Next.js Engineer (Remote) | Sathish G",
  description:
    "Hire a remote full-stack engineer for Flutter mobile apps, Next.js web portals, Node.js APIs, and AWS cloud. 4–8 week startup MVPs with USD billing.",
  alternates: {
    canonical: "https://www.sathishdev.in/full-stack-developer",
  },
  openGraph: {
    title: "Full-Stack Flutter & Next.js Engineer (Remote) | Sathish G",
    description:
      "Remote full-stack web and mobile engineer specializing in Flutter, Next.js, Node.js, PostgreSQL, and AWS for global startups.",
    url: "https://www.sathishdev.in/full-stack-developer",
    siteName: "Sathish G",
    type: "website",
    images: [
      {
        url: "https://www.sathishdev.in/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Sathish G — Full Stack Developer",
      },
    ],
  },
};

export default function FullStackDeveloper() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "name": "Sathish G — Full Stack Developer India",
              "image": "https://www.sathishdev.in/sathish.png",
              "url": "https://www.sathishdev.in/full-stack-developer",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Coimbatore",
                "addressRegion": "Tamil Nadu",
                "addressCountry": "IN"
              },
              "priceRange": "$$",
              "areaServed": ["Worldwide", "United States", "United Kingdom", "UAE", "Singapore", "India"],
              "knowsAbout": ["Full Stack Engineering", "React", "Next.js", "Node.js", "Flutter", "PostgreSQL", "AWS"]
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
                  "name": "Full Stack Developer",
                  "item": "https://www.sathishdev.in/full-stack-developer"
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

        <div className={styles.badge}>END-TO-END ENGINEERING</div>

        <AnimeReveal direction="fade" duration={800}>
          <h1 className={styles.title}>FULL-STACK WEB &amp; MOBILE APP DEVELOPER IN INDIA</h1>
        </AnimeReveal>

        <p className={styles.subtitle}>
          Unified website and mobile app development services across India &amp; remote worldwide — bridging high-speed web portals &amp; Progressive Web Apps (React / Next.js), cross-platform mobile apps (Flutter Android &amp; iOS), custom CRM/LMS APIs (Node.js / PostgreSQL), and AWS Docker cloud infrastructure.
        </p>

        <div className={styles.ctaGrid}>
          <Link href="/contact" className={styles.primaryBtn}>
            Hire Full Stack Engineer &rarr;
          </Link>
          <Link href="/work" className={styles.secondaryBtn}>
            View Case Studies
          </Link>
        </div>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Unified Web, Mobile &amp; Cloud Systems</h2>
          <div className={styles.contentBlock}>
            <p>
              Instead of hiring separate developers for mobile, frontend web, backend API, and DevOps, I build unified software architectures for businesses across India (Bengaluru, Mumbai, Chennai, Coimbatore, Hyderabad) and global remote startups. From{" "}
              <Link href="/services/ai-automation" style={{ color: "#a3e635", textDecoration: "underline" }}>AI automation &amp; Voice AI platforms</Link>
              {" "}to multi-role SaaS products like Mayiliragu LMS or Judah Food Delivery — check{" "}
              <Link href="/pricing" style={{ color: "#a3e635", textDecoration: "underline" }}>software &amp; app development costs in India</Link>.
            </p>
          </div>

          <div className={styles.gridTwo}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Frontend &amp; Mobile UI</h3>
              <p className={styles.cardDesc}>
                React.js, Next.js, and Flutter — responsive web layouts, custom widgets, state management, and smooth 60 FPS user experiences.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Backend &amp; DevOps</h3>
              <p className={styles.cardDesc}>
                Node.js, Express, PostgreSQL, Prisma ORM, MongoDB, Docker containers, Nginx reverse proxying, and AWS EC2 hosting.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>For International Startups (US, UK, EU, UAE &amp; SG)</h2>
          <div className={styles.gridTwo}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>4–8 Week MVP &amp; Voice AI Builds</h3>
              <p className={styles.cardDesc}>
                Ship a complete Next.js web app, Flutter mobile client, and Node.js/PostgreSQL API (including Voice AI &amp; RAG pipelines) with weekly Loom demos and daily GitHub PRs.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>USD Billing, NDA &amp; Overlap Hours</h3>
              <p className={styles.cardDesc}>
                Flexible fixed-scope milestones or weekly retainers billed in USD/EUR/GBP/AED via Wise, Stripe, or SWIFT wire. Mutual NDA and 100% IP assignment included, with daily US East, UK/EU, UAE, and Singapore overlap.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Complete Tech Stack</h2>
          <div className={styles.skillsList}>
            <span className={styles.skillBadge}>Flutter / Dart</span>
            <span className={styles.skillBadge}>React.js / Next.js</span>
            <span className={styles.skillBadge}>TypeScript</span>
            <span className={styles.skillBadge}>Node.js / Express</span>
            <span className={styles.skillBadge}>PostgreSQL / Prisma</span>
            <span className={styles.skillBadge}>MongoDB / Mongoose</span>
            <span className={styles.skillBadge}>AWS EC2 / S3</span>
            <span className={styles.skillBadge}>Docker Containerization</span>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Build Your Full Ecosystem</h2>
          <p className={styles.subtitle}>
            Ready to bring your full-stack product idea to reality? Reach out today.
          </p>
          <Link href="/contact" className={styles.primaryBtn}>
            Contact Sathish G &rarr;
          </Link>
        </section>
      </div>
    </main>
  );
}
