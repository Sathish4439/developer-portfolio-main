import Link from "next/link";
import styles from "./page.module.css";
import AnimeReveal from "../components/AnimeReveal";
import Testimonials from "../components/Testimonials";

const skills = [
  { name: "Flutter", icon: "devicon-flutter-plain colored" },
  { name: "React", icon: "devicon-react-original colored" },
  { name: "Node.js", icon: "devicon-nodejs-plain colored" },
  { name: "Next.js", icon: "devicon-nextjs-plain" },
  { name: "TypeScript", icon: "devicon-typescript-plain colored" },
  { name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark colored" },
  { name: "Docker", icon: "devicon-docker-plain colored" },
  { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
  { name: "Prisma ORM", icon: "devicon-prisma-original" },
  { name: "Firebase", icon: "devicon-firebase-plain colored" },
  { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
  { name: "Redis", icon: "devicon-redis-plain colored" },
  { name: "REST APIs", icon: "devicon-network-wired" },
];

const stats = [
  { value: "~3", label: "Years Experience" },
  { value: "15+", label: "Apps & Systems Built" },
  { value: "100%", label: "Code Ownership" },
  { value: "100%", label: "On-Time Delivery" },
];

const services = [
  { title: "Flutter App Dev", desc: "Android and iOS mobile apps built from one clean codebase.", href: "/services/flutter-development" },
  { title: "React Web Dev", desc: "Fast Next.js websites and stores that rank and convert.", href: "/services/react-development" },
  { title: "Custom ERP & POS", desc: "Offline billing software and textile ERP with zero seat fees.", href: "/erp-software-developer-coimbatore" },
  { title: "AI & Backend APIs", desc: "Voice AI calling agents, WhatsApp bots, and Node.js servers.", href: "/services/ai-automation" },
];

const brands = ["Elanoxtech", "Befhue", "MyShop POS", "Mayiliragu Academy", "Premium Parts", "akirva"];

const processSteps = [
  { num: "01", title: "Free Scope & Audit", desc: "Share your idea, current Excel sheet, or app goal in a quick call or WhatsApp chat." },
  { num: "02", title: "Fixed Cost & Timeline", desc: "Get a clear screen list, milestone dates, and exact INR or USD pricing before we start." },
  { num: "03", title: "Weekly Working Builds", desc: "Test real Android APKs and live staging links every week instead of waiting months." },
  { num: "04", title: "Test & Launch", desc: "Ship to Google Play, Apple App Store, AWS, or Vercel with speed and security checks." },
  { num: "05", title: "100% Code Handover", desc: "All GitHub code, databases, and cloud accounts stay yours with zero monthly lock-in." },
];

const projectIncludes = [
  "100% GitHub source code & database ownership",
  "Direct chat with the senior engineer (no agency layer)",
  "Transparent cost estimates in INR & USD (/pricing)",
  "Offline-first SQLite sync for weak store Wi-Fi",
  "Razorpay, UPI, Stripe & WhatsApp API setup",
  "Post-launch bug fixes & Play Store updates",
];

const featuredProjects = [
  {
    title: "VoiceVertick AI — Voice Calling Agent Platform",
    tagline: "Under 800ms Response • Indian & Global Telephony • Real-Time CRM",
    desc: "An AI phone calling platform built for Indian and global teams. It talks naturally in Tamil, Tanglish, Hindi, and English, qualifies leads live, and tracks per-second call usage.",
    href: "/work/voice-vertick",
    badge: "Flagship AI System",
    image: "/projects/home/voicevertick-dashboard.webp",
    imageAlt: "VoiceVertick AI call intelligence dashboard and live lead scorecard built with Node.js and WebSockets",
    tags: ["Node.js", "WebSocket", "Sarvam AI", "GPT-4o-mini", "Prisma"],
  },
  {
    title: "FlatSMS — Android Cellular SMS Gateway SaaS",
    tagline: "Live WebSockets • BullMQ Job Queues • Multi-Device API",
    desc: "A cloud SaaS gateway that turns Android phones with SIM cards into an API-ready 2-way SMS system. Businesses use it for OTPs, order alerts, and webhook tracking.",
    href: "/work/flatsms-sms-gateway",
    badge: "Cloud SaaS Platform",
    image: "/projects/home/flatsms-gateway.webp",
    imageAlt: "FlatSMS distributed Android SMS gateway cloud dashboard engineered with Node.js and BullMQ",
    tags: ["Node.js", "Express 5", "WebSocket", "BullMQ", "React 19", "Kotlin"],
  },
  {
    title: "MyShop — Offline Grocery POS & ERP",
    tagline: "Works Without Internet • Barcode Scan • Thermal Print • WhatsApp Khata",
    desc: "An offline-first billing and inventory app for retail shops and supermarkets. Cashiers scan barcodes, print Bluetooth GST bills during power cuts, and send WhatsApp Khata updates.",
    href: "/work/myshop-pos",
    liveUrl: "https://myshop.sathishdev.in",
    liveLabel: "Official POS Site 🌐",
    badge: "Live Production App",
    image: "/projects/home/myshop-portal.webp",
    imageAlt: "MyShop offline-first Flutter grocery billing POS and retail inventory platform",
    tags: ["Flutter", "Drift SQLite", "Next.js 14", "WhatsApp API", "ESC/POS"],
  },
];

export default function Home() {
  return (
    <main className={`${styles.main} fadeIn`}>
      {/* ─────────── HERO ─────────── */}
      <section className={styles.heroSection}>
        <h1 className={styles.heroH1}>Sathish G — Full-Stack &amp; Mobile App Engineer — Scalable Digital Products</h1>

        {/* ── DESKTOP HERO: PORT | image | FOLIO (hidden on mobile) ── */}
        <div className={`${styles.heroTitleRow} ${styles.heroDesktop}`}>
          <div className={styles.portSide}>
            <div>
              <span className={`${styles.heroWord} ${styles.heroPortAnim}`}>PORT</span>
            </div>
          </div>

          <div className={styles.heroImgWrap}>
            <div style={{ display: "contents" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/sathish.webp"
                alt="Portrait of Sathish G, mobile app, Next.js website, and custom ERP software engineer in India"
                width={400}
                height={400}
                fetchPriority="high"
                className={styles.heroImg}
              />
            </div>
          </div>

          <div className={styles.folioSide}>
            <div>
              <span className={`${styles.heroWord} ${styles.heroFolioAnim}`}>FOLIO</span>
            </div>
          </div>
        </div>

        {/* Centered Role & Availability Meta Row (Desktop) */}
        <div className={`${styles.heroMetaRow} ${styles.heroDesktop} ${styles.heroRiseAnim}`}>
          <div className={styles.heroBadgeWrap}>
            <div className={styles.heroBadgeBg} />
            <div className={styles.heroBadgeText}>Full Stack &amp; Mobile Engineer</div>
          </div>
          <div className={styles.locationBadge}>
            <span className={styles.locationPin}>🌐</span>
            <span className={styles.locationText}>Available Worldwide • India (IST) • Remote</span>
          </div>
        </div>

        {/* ── MOBILE HERO: stacked image + text (hidden on desktop) ── */}
        <div className={styles.heroMobile}>
          {/* Profile image */}
          <div className={styles.heroMobileImg}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/sathish.webp"
              alt="Portrait of Sathish G, mobile app, Next.js website, and custom ERP software engineer in India"
              width={260}
              height={260}
              fetchPriority="high"
              className={styles.heroImg}
            />
          </div>
          {/* PORTFOLIO text */}
          <div className={styles.heroMobileTitle}>
            <span className={styles.heroWordMobile}>PORT</span>
            <span className={styles.heroWordMobile}>FOLIO</span>
          </div>
          {/* Role badge */}
          <div className={styles.heroMobileBadge}>Full Stack &amp; Mobile Engineer</div>
          {/* Location */}
          <div className={styles.heroMobileLocation}>
            <span>🌐</span>
            <span>Available Worldwide • India (IST) • Remote</span>
          </div>
        </div>

        <p className={`${styles.heroOffer} ${styles.heroRiseAnim}`}>
          Stop losing time to Excel errors and slow sites. I build mobile apps, websites, offline billing POS, and AI tools in 2–8 weeks with 100% code ownership.
        </p>

        {/* Hero CTA & Availability */}
        <div className={styles.heroCta}>
          <Link href="/contact" className={styles.heroContactBtn}>
            Get Free Project Scope &rarr;
          </Link>
          <a
            href="https://wa.me/917868031207?text=Hi%20Sathish,%20I%20need%20a%20free%20software/app%20project%20estimate.%20Here%20is%20what%20we%20want%20to%20build:"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.heroWaBtn}
          >
            💬 Free Quote on WhatsApp
          </a>
          <Link href="/pricing" className={styles.heroResumeBtn}>
            Cost Calculator (₹ / $) &rarr;
          </Link>
        </div>

        {/* Scroll indicator */}
        <AnimeReveal direction="fade" duration={800} delay={800}>
          <div className={styles.scrollIndicator}>
            <span className={styles.scrollLabel}>Scroll</span>
            <div className={styles.scrollLine} />
          </div>
        </AnimeReveal>
      </section>

      {/* ─────────── INTRO CARD ─────────── */}
      <section className={styles.introSection}>
        <AnimeReveal direction="fade" duration={900}>
          <div className={styles.introCard}>
            {/* Left: Name + Description */}
            <aside className={styles.introLeft}>
              <h2 className={styles.introName}>
                Sathish <span className={styles.accent}>G</span>
              </h2>
              <p className={styles.introTagline}>
                I build fast mobile apps, clean websites, and custom billing software for Indian businesses and startups.
              </p>
              <p className={styles.introDesc}>
                With nearly 3 years of experience, I have shipped 15+ live systems on Google Play and AWS. Websites start at ₹20,000 in 2–3 weeks, and mobile apps ship in 4–8 weeks. Explore{" "}
                <Link href="/freelance-flutter-developer" className={styles.inlineLink}>freelance Flutter app development</Link>,{" "}
                <Link href="/pricing" className={styles.inlineLink}>rupee cost estimator</Link>,{" "}
                <Link href="/web-developer-karur" className={styles.inlineLink}>web designer in Karur</Link>, or custom ERP in{" "}
                <Link href="/custom-software-development-coimbatore" className={styles.inlineLink}>Coimbatore</Link> and{" "}
                <Link href="/app-developer-karur" className={styles.inlineLink}>Karur</Link>.
              </p>
              <Link href="/about" className={styles.introCta}>
                Learn More &rarr;
              </Link>
            </aside>

            {/* Middle: Skills pills */}
            <div className={styles.introMiddle}>
              <h3 className={styles.introSkillsHeading}>Specializations</h3>
              <AnimeReveal stagger={50} direction="fade" delay={200}>
                <ul className={styles.skillsList}>
                  {skills.map((s) => (
                    <li key={s.name} className={styles.skillPill}>
                      {s.icon && <i className={`${s.icon} ${styles.skillIcon}`} />}
                      <span>{s.name}</span>
                    </li>
                  ))}
                </ul>
              </AnimeReveal>
            </div>

            {/* Right: Stats */}
            <div className={styles.introRight}>
              <AnimeReveal stagger={80} direction="fade" delay={300}>
                <div className={styles.statsGrid}>
                  {stats.map(({ value, label }) => (
                    <div key={label} className={styles.statCard}>
                      <div className={styles.statValue}>{value}</div>
                      <div className={styles.statLabel}>{label}</div>
                    </div>
                  ))}
                </div>
              </AnimeReveal>
            </div>
          </div>
        </AnimeReveal>
      </section>

      {/* ─────────── TESTIMONIALS ─────────── */}
      <Testimonials />

      {/* ─────────── SERVICES ─────────── */}
      <section className={styles.servicesSection}>
        <AnimeReveal direction="fade" duration={800}>
          <div className={styles.sectionTop}>
            <h2 className={styles.sectionTitle}>Services</h2>
            <Link href="/services" className={styles.viewAllBtn}>View All Services &rarr;</Link>
          </div>
        </AnimeReveal>
        <AnimeReveal stagger={100} direction="fade" delay={150}>
          <div className={styles.servicesGrid}>
            {services.map((svc) => (
              <Link key={svc.title} href={svc.href} className={styles.serviceCard}>
                <h3 className={styles.serviceTitle}>{svc.title}</h3>
                <p className={styles.serviceDesc}>{svc.desc}</p>
              </Link>
            ))}
          </div>
        </AnimeReveal>
      </section>

      {/* ─────────── FEATURED CASE STUDIES & ARCHITECTURES ─────────── */}
      <section className={styles.featuredSection}>
        <AnimeReveal direction="fade" duration={800}>
          <div className={styles.sectionTop}>
            <h2 className={styles.sectionTitle}>Featured Systems</h2>
            <Link href="/work" className={styles.viewAllBtn}>Explore All Case Studies &rarr;</Link>
          </div>
        </AnimeReveal>
        <AnimeReveal stagger={100} direction="fade" delay={150}>
          <div className={styles.featuredGrid}>
            {featuredProjects.map((p) => (
              <div key={p.title} className={styles.featuredCard}>
                <div>
                  <div className={styles.featuredMedia}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      width={640}
                      height={360}
                      loading="lazy"
                      className={styles.featuredImg}
                    />
                  </div>
                  <span className={styles.featuredBadge}>{p.badge}</span>
                  <h3 className={styles.featuredTitle}>
                    <Link href={p.href} prefetch={false} style={{ textDecoration: "none", color: "inherit" }}>
                      {p.title}
                    </Link>
                  </h3>
                  <div className={styles.featuredTagline}>{p.tagline}</div>
                  <p className={styles.featuredDesc}>{p.desc}</p>
                  <div className={styles.featuredTags}>
                    {p.tags.map((t) => (
                      <span key={t} className={styles.featuredTag}>{t}</span>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", alignItems: "center", marginTop: "auto", paddingTop: "1rem" }}>
                  <Link href={p.href} prefetch={false} className={styles.featuredCta} style={{ textDecoration: "none" }}>
                    <span>Case Study</span>
                    <span>&rarr;</span>
                  </Link>
                  {"liveUrl" in p && p.liveUrl && (
                    <a
                      href={p.liveUrl as string}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.featuredCta}
                      style={{ color: "#38bdf8", textDecoration: "none" }}
                      title={`${p.title} Official Site`}
                    >
                      <span>{(p as { liveLabel?: string }).liveLabel || "Live Site 🌐"}</span>
                      <span>&rarr;</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </AnimeReveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "1rem", marginTop: "2rem" }}>
          <figure style={{ margin: 0, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: "14px", padding: "0.75rem", textAlign: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/home/myshop-mobile-sales.webp" alt="MyShop mobile store profit and sales dashboard screen built with Flutter" width={540} height={968} loading="lazy" style={{ width: "100%", height: "auto", borderRadius: "8px" }} />
            <figcaption style={{ color: "#a1a1aa", fontSize: "0.82rem", marginTop: "0.5rem" }}>Daily Sales Mobile App</figcaption>
          </figure>
          <figure style={{ margin: 0, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: "14px", padding: "0.75rem", textAlign: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/home/myshop-mobile-pos.webp" alt="Offline POS barcode checkout screen running without internet in Flutter app" width={540} height={968} loading="lazy" style={{ width: "100%", height: "auto", borderRadius: "8px" }} />
            <figcaption style={{ color: "#a1a1aa", fontSize: "0.82rem", marginTop: "0.5rem" }}>Offline Barcode Billing</figcaption>
          </figure>
          <figure style={{ margin: 0, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.09)", borderRadius: "14px", padding: "0.75rem", textAlign: "center" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/projects/home/myshop-mobile-receipt.webp" alt="Bluetooth ESC/POS thermal receipt printing from offline retail POS software" width={540} height={968} loading="lazy" style={{ width: "100%", height: "auto", borderRadius: "8px" }} />
            <figcaption style={{ color: "#a1a1aa", fontSize: "0.82rem", marginTop: "0.5rem" }}>Thermal Receipt Print</figcaption>
          </figure>
        </div>
      </section>

      {/* ─────────── MY PROCESS & DELIVERABLES ─────────── */}
      <section className={styles.whySection} style={{ paddingTop: "1rem" }}>
        <div className={styles.whyCard}>
          <h2 className={styles.whyTitle}>Who I Am &amp; How We Build Your Software</h2>
          <p style={{ color: "#d4d4d8", fontSize: "0.98rem", lineHeight: 1.65, maxWidth: "820px", marginBottom: "1.5rem" }}>
            I am Sathish G, a full-stack and mobile developer based in Tamil Nadu, India. You work directly with me from day one—no sales middlemen, no hidden monthly seat fees, and clear progress every week.
          </p>
          <ol className={styles.processList}>
            {processSteps.map((step) => (
              <li key={step.num} className={styles.processStep}>
                <span className={styles.processNum}>STEP {step.num}</span>
                <h3 className={styles.processTitle}>{step.title}</h3>
                <p className={styles.processDesc}>{step.desc}</p>
              </li>
            ))}
          </ol>
          <h3 style={{ color: "#a3e635", fontSize: "1.05rem", marginBottom: "0.75rem" }}>Every Project Includes</h3>
          <ul className={styles.checkList} style={{ marginBottom: "1.75rem" }}>
            {projectIncludes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h3 style={{ color: "#a3e635", fontSize: "1.05rem", marginBottom: "0.75rem" }}>Starting Budgets &amp; Timelines (India)</h3>
          <div style={{ overflowX: "auto", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.92rem", color: "#e4e4e7" }}>
              <thead>
                <tr style={{ background: "rgba(163, 230, 53, 0.1)", color: "#a3e635", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
                  <th style={{ padding: "0.75rem 1rem" }}>Service</th>
                  <th style={{ padding: "0.75rem 1rem" }}>Starting Price</th>
                  <th style={{ padding: "0.75rem 1rem" }}>Delivery Time</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.7rem 1rem", fontWeight: 600 }}>Business Website (Next.js SEO)</td>
                  <td style={{ padding: "0.7rem 1rem", color: "#a3e635" }}>₹20,000+</td>
                  <td style={{ padding: "0.7rem 1rem" }}>2 – 3 weeks</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.7rem 1rem", fontWeight: 600 }}>Offline GST Billing POS</td>
                  <td style={{ padding: "0.7rem 1rem", color: "#a3e635" }}>₹25,000+</td>
                  <td style={{ padding: "0.7rem 1rem" }}>2 – 4 weeks</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.7rem 1rem", fontWeight: 600 }}>Flutter Android &amp; iOS App</td>
                  <td style={{ padding: "0.7rem 1rem", color: "#a3e635" }}>₹45,000+</td>
                  <td style={{ padding: "0.7rem 1rem" }}>4 – 8 weeks</td>
                </tr>
                <tr>
                  <td style={{ padding: "0.7rem 1rem", fontWeight: 600 }}>Custom ERP &amp; AI Automation</td>
                  <td style={{ padding: "0.7rem 1rem", color: "#a3e635" }}>₹65,000+ (AI from ₹35k)</td>
                  <td style={{ padding: "0.7rem 1rem" }}>4 – 12 weeks</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─────────── EXPERIENCE TIMELINE ─────────── */}
      <section className={styles.experienceSection}>
        <AnimeReveal direction="fade" duration={800}>
          <div className={styles.sectionTop}>
            <h2 className={styles.sectionTitle}>Work Experience</h2>
            <Link href="/about" className={styles.viewAllBtn}>More About Me &rarr;</Link>
          </div>
        </AnimeReveal>

        <div className={styles.timeline}>
          <AnimeReveal stagger={100} direction="fade" delay={150}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <h3 className={styles.roleTitle}>Full Stack &amp; Mobile Consultant</h3>
                <span className={styles.duration}>Sep 2025 - Present</span>
              </div>
              <div className={styles.companyLoc}>
                <span className={styles.company}>Independent &amp; Startup Product Lead</span>
                <span className={styles.loc}>Coimbatore &amp; Karur, TN (Remote / Hybrid)</span>
              </div>
              <p className={styles.timelineDesc}>
                Engineered the complete Judah Food Delivery 3-app ecosystem with Flutter &amp; Socket.io and developed multi-tenant facility management SaaS systems using Node.js &amp; PostgreSQL.
              </p>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <h3 className={styles.roleTitle}>Flutter Developer</h3>
                <span className={styles.duration}>Jul 2024 - Sep 2025</span>
              </div>
              <div className={styles.companyLoc}>
                <span className={styles.company}>Elanoxtech</span>
                <span className={styles.loc}>Chennai, TN (On-site)</span>
              </div>
              <p className={styles.timelineDesc}>
                Built key cross-platform mobile apps (Virtual to Live, Ovantica, lalassa) integrating Google Maps tracking APIs, Firebase listeners, and secure payment modules.
              </p>
            </div>

            <div className={styles.timelineItem}>
              <div className={styles.timelineHeader}>
                <h3 className={styles.roleTitle}>Freelance / Independent Developer</h3>
                <span className={styles.duration}>Jun 2023 - Jun 2024</span>
              </div>
              <div className={styles.companyLoc}>
                <span className={styles.company}>Freelance</span>
                <span className={styles.loc}>Coimbatore &amp; Karur, TN</span>
              </div>
              <p className={styles.timelineDesc}>
                Architected enterprise systems including MyShop Grocery POS with Drift offline SQLite synchronization, Premium Parts ERP, and Mayiliragu Academy learning portal.
              </p>
            </div>
          </AnimeReveal>
        </div>
      </section>

      {/* ─────────── WHY WORK WITH ME ─────────── */}
      <section className={styles.whySection}>
        <AnimeReveal direction="fade" duration={800}>
          <div className={styles.whyCard}>
            <h2 className={styles.whyTitle}>Why Founders &amp; Recruiters Choose Sathish G</h2>
            <div className={styles.whyGrid}>
              <div className={styles.whyItem}>
                <div className={styles.whyItemHeader}>
                  <span className={styles.whyIcon}>⚡</span>
                  <h3 className={styles.whyItemTitle}>Full-Stack Coverage</h3>
                </div>
                <p className={styles.whyItemDesc}>
                  Flutter mobile apps, Next.js web platforms, Node.js backends,{" "}
                  <Link href="/services/ai-automation" style={{ color: "#a3e635", textDecoration: "underline" }}>AI automation</Link>, and AWS deployment — one dedicated engineer providing complete product coverage.
                </p>
              </div>

              <div className={styles.whyItem}>
                <div className={styles.whyItemHeader}>
                  <span className={styles.whyIcon}>🚀</span>
                  <h3 className={styles.whyItemTitle}>Real Production Proof</h3>
                </div>
                <p className={styles.whyItemDesc}>
                  Every listed app is shipped and active. Serving 1,000+ daily users across food delivery, LMS, and ERP enterprise platforms.
                </p>
              </div>

              <div className={styles.whyItem}>
                <div className={styles.whyItemHeader}>
                  <span className={styles.whyIcon}>🎯</span>
                  <h3 className={styles.whyItemTitle}>Sub-100ms API Latencies</h3>
                </div>
                <p className={styles.whyItemDesc}>
                  High-speed backend performance micro-tuned with Prisma ORM indexes, PostgreSQL queries, and Redis caching layers.
                </p>
              </div>

              <div className={styles.whyItem}>
                <div className={styles.whyItemHeader}>
                  <span className={styles.whyIcon}>📱</span>
                  <h3 className={styles.whyItemTitle}>End-to-End Delivery</h3>
                </div>
                <p className={styles.whyItemDesc}>
                  From initial Figma UI wireframes to Google Play and Apple App Store publishing with zero-crash stability.
                </p>
              </div>

              <div className={styles.whyItem}>
                <div className={styles.whyItemHeader}>
                  <span className={styles.whyIcon}>🤝</span>
                  <h3 className={styles.whyItemTitle}>Direct Communication</h3>
                </div>
                <p className={styles.whyItemDesc}>
                  Daily async updates, clear milestone tracking, and transparent progress without agency middleman delays.
                </p>
              </div>
            </div>
          </div>
        </AnimeReveal>
      </section>

      {/* ─────────── HOME BUYER FAQS ─────────── */}
      <section className={styles.whySection} style={{ paddingTop: "1rem" }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "What is the cost of custom ERP, mobile app, or website development in India?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Next.js business websites start at ₹20,000, offline GST billing POS setups start at ₹25,000, Flutter Android/iOS apps start at ₹45,000, AI automation workflows start at ₹35,000, and custom manufacturing or textile ERPs start at ₹65,000 with zero monthly per-user license fees.",
                  },
                },
                {
                  "@type": "Question",
                  "name": "How long does it take to build a mobile app, website, or textile ERP?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Business websites and focused offline POS setups typically launch in 2–3 weeks. Full-stack Flutter + Node.js MVPs ship in 4–8 weeks, while multi-department custom ERPs deploy in phased 4–12 week milestones.",
                  },
                },
                {
                  "@type": "Question",
                  "name": "Do I get 100% source code ownership?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Custom application repositories, PostgreSQL database schemas, and AWS or Vercel infrastructure are handed over in your GitHub and cloud accounts with full ownership and zero recurring seat fees.",
                  },
                },
                {
                  "@type": "Question",
                  "name": "Can your billing POS and business apps work without internet?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. Using Flutter with local Drift SQLite (WAL) synchronization and Bluetooth ESC/POS thermal receipt printing, checkout and floor logs continue working reliably through power cuts or weak signal and sync when connectivity returns.",
                  },
                },
                {
                  "@type": "Question",
                  "name": "Which locations do you serve?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Available on-site across Karur, Coimbatore, Tiruppur, and Erode in Tamil Nadu, and remotely for clients across India (Bengaluru, Chennai, Mumbai, Delhi, Surat, Hyderabad) as well as US, UK, EU, UAE, and Singapore startups.",
                  },
                },
              ],
            }),
          }}
        />
        <div className={styles.whyCard}>
          <h2 className={styles.whyTitle}>Frequently Asked Questions — Apps, Websites &amp; Custom ERP</h2>
          <div className={styles.whyGrid}>
            <div className={styles.whyItem}>
              <h3 className={styles.whyItemTitle}>What does custom software or app development cost?</h3>
              <p className={styles.whyItemDesc}>
                Websites start at ₹20,000, offline GST billing POS from ₹25,000, Flutter apps from ₹45,000, and custom ERPs from ₹65,000 with zero monthly license fees. Check our{" "}
                <Link href="/pricing" className={styles.inlineLink}>interactive India pricing estimator</Link>.
              </p>
            </div>
            <div className={styles.whyItem}>
              <h3 className={styles.whyItemTitle}>How fast do you deliver a working system?</h3>
              <p className={styles.whyItemDesc}>
                Websites and single-store billing systems ship in 2–3 weeks. Full-stack Flutter + Node.js MVPs ship in 4–8 weeks with weekly staging demos.
              </p>
            </div>
            <div className={styles.whyItem}>
              <h3 className={styles.whyItemTitle}>Do I get 100% source code ownership?</h3>
              <p className={styles.whyItemDesc}>
                Yes. Codebase, database schema, and cloud accounts stay under your own GitHub, AWS/Vercel, and Google Play accounts with zero agency lock-in.
              </p>
            </div>
            <div className={styles.whyItem}>
              <h3 className={styles.whyItemTitle}>Can billing POS or factory apps work offline?</h3>
              <p className={styles.whyItemDesc}>
                Yes. Local SQLite offline-first storage and 58mm/80mm Bluetooth thermal receipts keep running without internet and sync safely later. Explore{" "}
                <Link href="/grocery-billing-software-india" className={styles.inlineLink}>offline POS billing</Link>.
              </p>
            </div>
            <div className={styles.whyItem}>
              <h3 className={styles.whyItemTitle}>Do you serve Karur, Coimbatore &amp; all India?</h3>
              <p className={styles.whyItemDesc}>
                Yes — on-site support across{" "}
                <Link href="/app-developer-karur" className={styles.inlineLink}>Karur</Link>,{" "}
                <Link href="/erp-software-developer-coimbatore" className={styles.inlineLink}>Coimbatore</Link>, and{" "}
                <Link href="/garment-erp-software-tirupur" className={styles.inlineLink}>Tiruppur</Link>, plus remote delivery across India &amp; worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────── BRANDS ─────────── */}
      <section className={styles.brandsSection}>
        <AnimeReveal direction="fade" duration={800}>
          <div>
            <h2 className={styles.brandsTitle}>Brands Worked With</h2>
            <div className={styles.brandsCard}>
              <AnimeReveal stagger={60} direction="fade" delay={200}>
                <div className={styles.brandsRow}>
                  {brands.map((b) => (
                    <span key={b} className={styles.brandName}>{b}</span>
                  ))}
                </div>
              </AnimeReveal>
            </div>
          </div>
        </AnimeReveal>
      </section>

      {/* ─────────── CTA ─────────── */}
      <section className={styles.ctaSection}>
        <AnimeReveal direction="fade" duration={1000}>
          <div className={styles.ctaCard}>
            <div className={styles.ctaGlow1} />
            <div className={styles.ctaGlow2} />
            <h2 className={styles.ctaTitle}>DISCUSS YOUR PROJECT</h2>
            <p className={styles.ctaText}>I build Flutter mobile apps, full-stack MVPs, and custom business software (inventory, billing, and order workflows) — working directly with you from discussion through delivery.</p>

            <div className={styles.contactDetailsRow}>
              <a href="mailto:sathishg.dev@gmail.com" className={styles.contactPill}>
                📧 sathishg.dev@gmail.com
              </a>
              <a href="https://wa.me/917868031207?text=Hi%20Sathish,%20I%20would%20like%20to%20discuss%20a%20project" target="_blank" rel="noopener noreferrer" className={styles.contactPill}>
                💬 WhatsApp: +91 7868031207
              </a>
              <span className={styles.contactPill}>
                🌐 Remote Worldwide • IST (US/EU Overlap)
              </span>
            </div>

            <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact" className={styles.ctaBtn}>Discuss Your Project &rarr;</Link>
              <a
                href="https://wa.me/917868031207?text=Hi%20Sathish,%20I%20would%20like%20to%20discuss%20a%20project"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.heroWaBtn}
              >
                💬 Chat on WhatsApp
              </a>
              <a href="/Sathish_G_Resume.pdf" target="_blank" rel="noopener noreferrer" className={styles.resumeCtaBtn}>Download Resume</a>
            </div>
          </div>
        </AnimeReveal>
      </section>
    </main>
  );
}
