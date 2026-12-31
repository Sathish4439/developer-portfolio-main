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
  { title: "Flutter App Dev", desc: "Fast apps for both Android and iOS.", href: "/services/flutter-development" },
  { title: "React Web Dev", desc: "Clean sites and portals built with Next.js.", href: "/services/react-development" },
  { title: "Node.js Backend", desc: "Fast APIs and live data systems.", href: "/nodejs-developer" },
  { title: "Full Stack & Cloud", desc: "Hosting, Docker, and smooth app launches.", href: "/full-stack-developer" },
];

const brands = ["Elanoxtech", "Befhue", "MyShop POS", "Mayiliragu Academy", "Premium Parts", "akirva"];

const featuredProjects = [
  {
    title: "VoiceVertick AI — Voice Calling & Lead CRM",
    tagline: "Fast voice calls • Twilio • Sarvam AI • Tamil & English",
    desc: "An AI phone agent that answers calls in under a second. It speaks Tamil and English, handles questions, scores leads, and logs every call clearly.",
    href: "/work/voice-vertick",
    image: "/projects/home/voicevertick-analytics.webp",
    imageAlt: "VoiceVertick AI call analytics dashboard built with Node.js and WebSockets",
    badge: "Voice AI Platform",
    tags: ["Node.js", "WebSocket", "Sarvam AI", "Prisma"],
  },
  {
    title: "FlatSMS — Android SMS Gateway SaaS",
    tagline: "Job queues • Live WebSockets • Android SIM gateway",
    desc: "A cloud tool that turns normal Android phones into a reliable SMS API. Teams send and track two-way text messages from one clean web dashboard.",
    href: "/work/flatsms-sms-gateway",
    image: "/projects/home/flatsms-gateway.webp",
    imageAlt: "FlatSMS Android SMS gateway SaaS dashboard built with React and BullMQ",
    badge: "Cloud SaaS Tool",
    tags: ["Node.js", "BullMQ", "React 19", "Kotlin"],
  },
  {
    title: "MyShop — Offline Grocery POS & Billing App",
    tagline: "Offline SQLite • Thermal printing • WhatsApp reminders",
    desc: "A fast billing app for grocery shops and supermarkets. It works even without internet, prints 58mm/80mm receipts, and sends WhatsApp credit reminders.",
    href: "/work/myshop-pos",
    image: "/projects/home/myshop-portal.webp",
    imageAlt: "MyShop offline-first grocery POS billing portal built with Flutter and Next.js",
    liveUrl: "https://myshop.sathishdev.in",
    liveLabel: "Official POS Site",
    badge: "Offline POS & ERP",
    tags: ["Flutter", "SQLite", "Next.js", "WhatsApp API"],
  },
  {
    title: "Mayiliragu Academy — Flutter LMS & Exam App",
    tagline: "Live on Google Play • Video lectures • Online tests",
    desc: "A mobile learning app serving 1,000+ students preparing for TNPSC exams. Includes protected video lessons, live timed tests, and clear scorecards.",
    href: "/work/mayiliragu-academy",
    image: "/projects/home/mayiliragu-home.webp",
    imageAlt: "Mayiliragu Academy Flutter LMS home screen live on Google Play",
    liveUrl: "https://mayiliragu.co.in/",
    liveLabel: "Live Website",
    badge: "EdTech App",
    tags: ["Flutter", "React 19", "Node.js", "AWS"],
  },
  {
    title: "MyShop Mobile Checkout & Barcode Scanner",
    tagline: "Instant barcode scan • Cash & UPI • Stock sync",
    desc: "Simple mobile checkout built for busy shop counters. Staff scan items fast, apply discounts, print bills, and track daily profit in real time.",
    href: "/work/myshop-pos",
    image: "/projects/home/myshop-mobile-pos.webp",
    imageAlt: "MyShop Android mobile POS barcode checkout screen",
    badge: "Mobile Retail",
    tags: ["Flutter", "Drift SQLite", "ESC/POS"],
  },
  {
    title: "MyShop Stock & Sales Tracker",
    tagline: "Low-stock alerts • Daily profit • Clean reports",
    desc: "See what sells best each day. Get quick alerts when stock runs low. Check cash flow and store profit in seconds.",
    href: "/work/myshop-pos",
    image: "/projects/home/myshop-inventory.webp",
    imageAlt: "MyShop store stock and inventory tracking screen",
    badge: "Retail ERP",
    tags: ["Flutter", "SQLite", "POS"],
  },
  {
    title: "MyShop WhatsApp Credit Ledger",
    tagline: "One-tap reminders • Clear dues • Tamil & English",
    desc: "Track store credit with zero paper books. Send polite balance alerts on WhatsApp with your UPI QR code.",
    href: "/work/myshop-pos",
    image: "/projects/home/myshop-khata.webp",
    imageAlt: "MyShop WhatsApp customer credit ledger and reminder screen",
    badge: "WhatsApp Tools",
    tags: ["WhatsApp API", "Flutter", "UPI"],
  },
  {
    title: "Mayiliragu Live Test & Score View",
    tagline: "Timed mock tests • Instant rank • Easy review",
    desc: "Students take timed exams right on their phone. They see clear scores, weak topics, and rank as soon as they finish.",
    href: "/work/mayiliragu-academy",
    image: "/projects/home/mayiliragu-exam.webp",
    imageAlt: "Mayiliragu Academy live online test screen in Flutter",
    badge: "Exam App",
    tags: ["Flutter", "Node.js", "AWS"],
  },
];

export default function Home() {
  return (
    <main className={`${styles.main} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://www.sathishdev.in/",
              },
            ],
          }),
        }}
      />
      {/* ─────────── HERO ─────────── */}
      <section className={styles.heroSection}>
        <h1 className={styles.heroH1}>Sathish G — Flutter, Web &amp; ERP Developer in India</h1>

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
                srcSet="/sathish-sm.webp 260w, /sathish.webp 500w"
                sizes="(max-width: 768px) 260px, 400px"
                alt="Portrait of Sathish G, app, web, and ERP engineer in India."
                width={500}
                height={500}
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
              srcSet="/sathish-sm.webp 260w, /sathish.webp 500w"
              sizes="260px"
              alt="Portrait of Sathish G, app, web, and ERP engineer in India."
              width={500}
              height={500}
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
          I build fast mobile apps, clean business websites, offline billing POS, and custom ERP tools in 2–8 weeks. You talk directly with the engineer and own 100% of your code.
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
          <Link href="/work" className={styles.heroResumeBtn}>
            View Case Studies &rarr;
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
              <h2 id="who-i-am" className={styles.introName}>
                Sathish <span className={styles.accent}>G</span>
              </h2>
              <p className={styles.introTagline}>
                I build fast phone apps, clean web sites, and easy shop billing tools.
              </p>
              <p className={styles.introDesc}>
                Nearly 3 years shipping 15+ live apps and sites across India. You talk straight to me from day one to launch. Sites start at ₹20,000 in 2–3 weeks. Apps ship in 4–8 weeks. Check my{" "}
                <Link href="/freelance-flutter-developer" className={styles.inlineLink}>Flutter app work</Link>,{" "}
                <Link href="/pricing" className={styles.inlineLink}>clear pricing</Link>,{" "}
                <Link href="/web-developer-karur" className={styles.inlineLink}>web design in Karur</Link>, or custom apps in{" "}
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
            <h2 id="services" className={styles.sectionTitle}>Software Development Services</h2>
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
            <h2 id="featured-work" className={styles.sectionTitle}>Featured Systems</h2>
            <Link href="/work" className={styles.viewAllBtn}>Explore All Case Studies &rarr;</Link>
          </div>
        </AnimeReveal>
        <AnimeReveal stagger={100} direction="fade" delay={150}>
          <div className={styles.featuredGrid}>
            {featuredProjects.map((p) => (
              <div key={p.title} className={styles.featuredCard}>
                <div>
                  {p.image && (
                    <div
                      style={{
                        marginBottom: "1rem",
                        borderRadius: "12px",
                        overflow: "hidden",
                        border: "1px solid rgba(255,255,255,0.1)",
                        background: "#0b0b0b",
                        aspectRatio: "16 / 10",
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.image}
                        alt={p.imageAlt}
                        width={640}
                        height={400}
                        loading="lazy"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                          display: "block",
                        }}
                      />
                    </div>
                  )}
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
      </section>

      {/* ─────────── EXPERIENCE TIMELINE ─────────── */}
      <section className={styles.experienceSection}>
        <AnimeReveal direction="fade" duration={800}>
          <div className={styles.sectionTop}>
            <h2 id="experience" className={styles.sectionTitle}>Work Experience</h2>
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
                Built the Judah Food Delivery app suite with live rider tracking. Also made SaaS web tools for teams using Node.js and Postgres.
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
                Built live phone apps like Virtual to Live, Ovantica, and lalassa. Added Google Maps, live chat alerts, and safe payment flows.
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
                Built MyShop POS that works offline with SQLite. Also built Premium Parts ERP and the Mayiliragu Academy student app.
              </p>
            </div>
          </AnimeReveal>
        </div>
      </section>

      {/* ─────────── WHY WORK WITH ME ─────────── */}
      <section className={styles.whySection}>
        <AnimeReveal direction="fade" duration={800}>
          <div className={styles.whyCard}>
            <h2 id="why-choose" className={styles.whyTitle}>Why Founders &amp; Recruiters Choose Sathish G</h2>
            <div className={styles.whyGrid}>
              <div className={styles.whyItem}>
                <div className={styles.whyItemHeader}>
                  <span className={styles.whyIcon}>⚡</span>
                  <h3 className={styles.whyItemTitle}>All-in-One Build</h3>
                </div>
                <p className={styles.whyItemDesc}>
                  I build your phone app, web site, backend, and{" "}
                  <Link href="/services/ai-automation" style={{ color: "#a3e635", textDecoration: "underline" }}>AI tools</Link>. One person handles the whole launch.
                </p>
              </div>

              <div className={styles.whyItem}>
                <div className={styles.whyItemHeader}>
                  <span className={styles.whyIcon}>🚀</span>
                  <h3 className={styles.whyItemTitle}>Live Apps You Can Test</h3>
                </div>
                <p className={styles.whyItemDesc}>
                  Every app shown here is live and used every day by 1,000+ real users across shops, food apps, and schools.
                </p>
              </div>

              <div className={styles.whyItem}>
                <div className={styles.whyItemHeader}>
                  <span className={styles.whyIcon}>🎯</span>
                  <h3 className={styles.whyItemTitle}>Fast Load Times</h3>
                </div>
                <p className={styles.whyItemDesc}>
                  Pages and APIs stay quick even on slow phone data. Smart caching keeps screens smooth for all users.
                </p>
              </div>

              <div className={styles.whyItem}>
                <div className={styles.whyItemHeader}>
                  <span className={styles.whyIcon}>📱</span>
                  <h3 className={styles.whyItemTitle}>Design to Store Launch</h3>
                </div>
                <p className={styles.whyItemDesc}>
                  From first screen sketch to Google Play and App Store release. I stay with you past go-live.
                </p>
              </div>

              <div className={styles.whyItem}>
                <div className={styles.whyItemHeader}>
                  <span className={styles.whyIcon}>🤝</span>
                  <h3 className={styles.whyItemTitle}>Direct Chat, No Delays</h3>
                </div>
                <p className={styles.whyItemDesc}>
                  You get clear daily updates and weekly demos. No sales team or slow middle layers.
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
          <h2 id="faq" className={styles.whyTitle}>Frequently Asked Questions — Apps, Websites &amp; Custom ERP</h2>
          <div className={styles.whyGrid}>
            <div className={styles.whyItem}>
              <h3 className={styles.whyItemTitle}>What does custom software or app development cost?</h3>
              <p className={styles.whyItemDesc}>
                Web sites start at ₹20,000. Offline billing POS starts at ₹25,000. Phone apps start at ₹45,000. Custom ERPs start at ₹65,000 with no monthly fee. Try our{" "}
                <Link href="/pricing" className={styles.inlineLink}>price tool</Link>.
              </p>
            </div>
            <div className={styles.whyItem}>
              <h3 className={styles.whyItemTitle}>How fast do you deliver a working system?</h3>
              <p className={styles.whyItemDesc}>
                Web sites and shop billing tools go live in 2 to 3 weeks. Full phone apps ship in 4 to 8 weeks with weekly demos.
              </p>
            </div>
            <div className={styles.whyItem}>
              <h3 className={styles.whyItemTitle}>Do I get 100% source code ownership?</h3>
              <p className={styles.whyItemDesc}>
                Yes. All code, data, and store apps live in your own GitHub, cloud, and Play Store accounts. Zero lock-in.
              </p>
            </div>
            <div className={styles.whyItem}>
              <h3 className={styles.whyItemTitle}>Can billing POS or factory apps work offline?</h3>
              <p className={styles.whyItemDesc}>
                Yes. Bills save on the device first and print with Bluetooth. Data syncs safely when the net comes back. See{" "}
                <Link href="/grocery-billing-software-india" className={styles.inlineLink}>offline POS billing</Link>.
              </p>
            </div>
            <div className={styles.whyItem}>
              <h3 className={styles.whyItemTitle}>Do you serve Chennai, Karur, Coimbatore &amp; India?</h3>
              <p className={styles.whyItemDesc}>
                Yes. I work with clients in Chennai,{" "}
                <Link href="/app-developer-karur" className={styles.inlineLink}>Karur</Link>,{" "}
                <Link href="/erp-software-developer-coimbatore" className={styles.inlineLink}>Coimbatore</Link>, and{" "}
                <Link href="/garment-erp-software-tirupur" className={styles.inlineLink}>Tiruppur</Link>. I also ship remote across India and worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────── BRANDS ─────────── */}
      <section className={styles.brandsSection}>
        <AnimeReveal direction="fade" duration={800}>
          <div>
            <h2 id="brands" className={styles.brandsTitle}>Brands Worked With</h2>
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
            <h2 id="contact-cta" className={styles.ctaTitle} style={{ textTransform: "uppercase" }}>Discuss Your Project</h2>
            <p className={styles.ctaText}>I build phone apps, web sites, and shop billing tools. You talk straight with me from day one to launch.</p>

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
