import Link from "next/link";
import styles from "./page.module.css";
import AnimeReveal from "../../components/AnimeReveal";

export const metadata = {
  title: "App, Web & ERP Development Services | Sathish G",
  description:
    "Flutter mobile apps, Next.js web portals, custom ERP/POS software, and Node.js APIs. Direct engineer collaboration in Coimbatore, Karur & remote.",
  alternates: {
    canonical: "https://www.sathishdev.in/services",
  },
  openGraph: {
    title: "App, Web & ERP Development Services | Sathish G",
    description:
      "Flutter mobile apps, Next.js web portals, custom ERP/POS software, and Node.js APIs. Direct engineer collaboration in Coimbatore, Karur & remote.",
    url: "https://www.sathishdev.in/services",
    siteName: "Sathish G",
    type: "website",
    images: [
      {
        url: "https://www.sathishdev.in/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Sathish G — App, Web & ERP Development Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "App, Web & ERP Development Services | Sathish G",
    description:
      "Flutter mobile apps, Next.js web portals, custom ERP/POS software, and Node.js APIs.",
    images: ["https://www.sathishdev.in/og-banner.jpg"],
  },
};

const services = [
  { title: "Flutter App Dev", slug: "/services/flutter-development", desc: "Cross-platform mobile apps for Android & iOS with custom widgets, native integrations, and robust state management." },
  { title: "Web Development", slug: "/web-developer-coimbatore", desc: "High-speed corporate websites, React & Next.js web applications, and admin portals optimized for conversions." },
  { title: "ERP & POS Software", slug: "/erp-software-developer-coimbatore", desc: "Custom business software, multi-warehouse inventory systems, retail billing POS, and automated payroll." },
  { title: "Windows Desktop Apps", slug: "/windows-desktop-app-developer", desc: "Offline-first desktop software for Windows with local SQLite database sync and direct thermal receipt printing." },
  { title: "Node.js Backend", slug: "/nodejs-developer", desc: "Scalable REST APIs, Express microservices, Prisma ORM schemas, and real-time Socket.io connections." },
  { title: "Full Stack Dev", slug: "/full-stack-developer", desc: "End-to-end integration mapping frontend layouts to secure, scalable Node.js backends and Prisma ORM schemas." },
  { title: "Custom Software", slug: "/custom-software-development-coimbatore", desc: "Tailor-made software engineering from MVP to enterprise scale for regional businesses and global founders." },
  { title: "React Web Dev", slug: "/services/react-development", desc: "Dynamic, fast, responsive web applications built with Next.js, modern CSS, and optimal client-side performance." },
  { title: "MVP Development", slug: "/freelance-flutter-developer", desc: "Rapid prototyping and minimum viable product creation for early stage setups, converting Figma files to clean code." },
  { title: "SaaS Platforms", slug: "/services/saas-development", desc: "Multi-tenant platforms with user management, subscription billing (Stripe/Razorpay), and complex admin workspaces." },
  { title: "AWS & DevOps", slug: "/nodejs-developer", desc: "Configuring containerized setups with Docker, Nginx reverse proxy, EC2 scaling, SSL setup, and CI/CD pipelines." },
  { title: "API Integration", slug: "/nodejs-developer", desc: "Connecting WhatsApp Cloud API, payment processors, maps tracking systems, mail gateways, and automated webhook flow." },
  { title: "AI Automation & Voice AI", slug: "/services/ai-automation", desc: "Autonomous Voice AI calling agents (Indian numbers), RAG knowledge bots, and WhatsApp billing/API automation." },
  { title: "Maintenance, Speed & SEO", slug: "/services/maintenance-and-seo", desc: "Monthly website maintenance, Next.js redesign & speed optimization, Flutter app updates, and Karur/Coimbatore local SEO." },
];

export default function Services() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      {/* ─────────── HERO ─────────── */}
      <section className={styles.heroSection}>
        <div className={`${styles.backLinkWrap} fadeIn stagger-1`}>
          <Link href="/" className={styles.backLink}>
            <span className={styles.backIcon}>&larr;</span>
            <span className={styles.backText}>Back to Home</span>
          </Link>
        </div>

        <div className={styles.titleArea}>
          <div className={`${styles.badge} fadeIn stagger-1`}>WHAT I DO</div>
          <AnimeReveal direction="fade" duration={800}>
            <h1 className={styles.title}>Full-Stack &amp; Mobile Software Development Services in Coimbatore</h1>
          </AnimeReveal>
          <div className={`${styles.titleLine} slideInLeft stagger-2`} />
        </div>
      </section>

      {/* ─────────── SERVICES LIST ─────────── */}
      <section className={styles.servicesSection}>
        <h2 style={{ fontFamily: "'Anton', Helvetica, sans-serif", fontSize: "clamp(24px, 3vw, 34px)", color: "#a3e635", marginBottom: "1.5rem" }}>
          Software, Mobile App, Web &amp; AI Services
        </h2>
        <AnimeReveal stagger={60} direction="fade" delay={150}>
          <div className={styles.servicesGrid}>
            {services.map((svc) => (
              <Link key={svc.title} href={svc.slug} className={styles.serviceCard} style={{ textDecoration: 'none' }}>
                <h3 className={styles.serviceTitle}>{svc.title}</h3>
                <p className={styles.serviceDesc}>{svc.desc}</p>
              </Link>
            ))}
          </div>
        </AnimeReveal>
      </section>

      {/* ─────────── REGIONAL & ARCHITECTURE LINKS ─────────── */}
      <section className={styles.servicesSection} style={{ paddingTop: 0 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
          <Link href="/flutter-app-development-coimbatore" className={styles.returnBtn}>
            Hire Flutter Developer in Coimbatore &rarr;
          </Link>
          <Link href="/freelance-flutter-developer" className={styles.returnBtn}>
            Freelance Flutter Developer &rarr;
          </Link>
          <Link href="/nodejs-developer" className={styles.returnBtn}>
            Node.js Application Developer &rarr;
          </Link>
          <Link href="/web-developer-karur" className={styles.returnBtn}>
            Web Developer in Karur &rarr;
          </Link>
          <Link href="/app-developer-karur" className={styles.returnBtn}>
            Software Development in Karur &rarr;
          </Link>
          <Link href="/services/ai-automation" className={styles.returnBtn}>
            AI Automation &amp; Voice AI India &rarr;
          </Link>
          <Link href="/pricing" className={styles.returnBtn}>
            App &amp; Website Cost India &rarr;
          </Link>
          <Link href="/grocery-billing-software-india" className={styles.returnBtn}>
            Grocery Billing Software India &rarr;
          </Link>
          <Link href="/textile-erp-software-india" className={styles.returnBtn}>
            Textile ERP Software India &rarr;
          </Link>
          <Link href="/services/maintenance-and-seo" className={styles.returnBtn}>
            Website Maintenance &amp; Local SEO &rarr;
          </Link>
          <Link href="/blogs/flutter-state-management-bloc-provider" className={styles.returnBtn}>
            BLoC vs Provider Guide &rarr;
          </Link>
        </div>
      </section>

      {/* ─────────── RETURN FOOTER ─────────── */}
      <section className={styles.returnFooter}>
        <AnimeReveal direction="fade" duration={600}>
          <Link href="/" className={styles.returnBtn}>
            <span className={styles.backIcon}>&larr;</span>
            <span className={styles.returnText}>Return to Home</span>
          </Link>
        </AnimeReveal>
      </section>
    </main>
  );
}
