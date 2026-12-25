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
  {
    title: "Flutter App Dev",
    desc: "Android and iOS apps from one clean code base.",
    href: "/services/flutter-development",
    bullets: ["60fps native screens", "Offline SQLite sync", "Play & App Store launch"],
  },
  {
    title: "React Web Dev",
    desc: "Fast Next.js sites and stores that rank on Google.",
    href: "/services/react-development",
    bullets: ["SEO-ready HTML pages", "Clean mobile design", "Custom admin tools"],
  },
  {
    title: "Custom ERP & POS",
    desc: "Offline shop billing and textile ERP with zero seat fees.",
    href: "/erp-software-developer-coimbatore",
    bullets: ["Barcode & GST bills", "Bluetooth thermal print", "WhatsApp order alerts"],
  },
  {
    title: "AI & Backend APIs",
    desc: "Voice AI bots, WhatsApp tools, and fast Node.js APIs.",
    href: "/services/ai-automation",
    bullets: ["AI voice call desks", "Razorpay & UPI hooks", "Safe cloud hosting"],
  },
];

const brands = ["Elanoxtech", "Befhue", "MyShop POS", "Mayiliragu Academy", "Premium Parts", "akirva"];

const processSteps = [
  { num: "01", title: "Free Scope Chat", desc: "Tell me your goal or share your billing sheet on WhatsApp." },
  { num: "02", title: "Clear Cost & Plan", desc: "Get a screen list, fixed price, and launch dates up front." },
  { num: "03", title: "Weekly App Builds", desc: "Test real APKs and live site links every Friday." },
  { num: "04", title: "Full Test & Launch", desc: "Run speed, UI, and bug checks before going live." },
  { num: "05", title: "100% Code Handover", desc: "Own your GitHub code and cloud with zero monthly fee." },
];

const projectIncludes = [
  "100% GitHub code and database rights",
  "Direct chat with Sathish, your senior engineer",
  "Clear INR and USD quotes via /pricing",
  "Offline SQLite sync for weak shop Wi-Fi",
  "UPI, Razorpay, Stripe, and WhatsApp links",
  "Launch bug fixes and store updates",
];

const featuredProjects = [
  {
    title: "VoiceVertick AI — Voice Calling Desk",
    tagline: "Fast Reply • Indian & Global Calls • Live Leads",
    desc: "An AI phone tool built for busy sales teams. It speaks Tamil, Tanglish, Hindi, and English, books client calls, and logs full reports.",
    bullets: ["Sub-second voice reply", "Live lead scorecards", "Webhook & CRM sync"],
    href: "/work/voice-vertick",
    badge: "Flagship AI System",
    image: "/projects/home/voicevertick-dashboard.webp",
    imageSm: "/projects/home/voicevertick-dashboard-sm.webp",
    width: 400,
    height: 225,
    imageAlt: "VoiceVertick AI call desk and lead scorecard panel.",
    tags: ["Node.js", "WebSocket", "Sarvam AI", "GPT-4o-mini", "Prisma"],
  },
  {
    title: "FlatSMS — Android SMS Gateway SaaS",
    tagline: "Live API • Phone Pairing • Instant OTP Alerts",
    desc: "A cloud tool that turns Android phones into an SMS API. Teams send OTP codes, order alerts, and check logs on a clean web site.",
    bullets: ["QR phone pairing", "Queue-safe API jobs", "Real-time webhook logs"],
    href: "/work/flatsms-sms-gateway",
    badge: "Cloud SaaS Platform",
    image: "/projects/home/flatsms-gateway.webp",
    imageSm: "/projects/home/flatsms-gateway-sm.webp",
    width: 400,
    height: 225,
    imageAlt: "FlatSMS Android SIM SMS API gateway web screen.",
    tags: ["Node.js", "Express 5", "WebSocket", "BullMQ", "React 19", "Kotlin"],
  },
  {
    title: "MyShop — Offline Retail POS & ERP",
    tagline: "Works Offline • Barcode Scan • Thermal Bill • WhatsApp",
    desc: "An offline billing app for grocery and textile shops. Cashiers scan goods, print GST bills during power cuts, and send WhatsApp dues.",
    bullets: ["0.3s offline checkout", "58mm & 80mm bill print", "Daily profit & tax reports"],
    href: "/work/myshop-pos",
    liveUrl: "https://myshop.sathishdev.in",
    liveLabel: "Official POS Site 🌐",
    badge: "Live Production App",
    image: "/projects/home/myshop-portal.webp",
    imageSm: "/projects/home/myshop-portal-sm.webp",
    width: 400,
    height: 223,
    imageAlt: "MyShop offline Flutter retail POS billing portal.",
    tags: ["Flutter", "Drift SQLite", "Next.js 14", "WhatsApp API", "ESC/POS"],
  },
];

const wideScreens = [
  {
    src: "/projects/home/voicevertick-studio.webp",
    sm: "/projects/home/voicevertick-studio-sm.webp",
    w: 400,
    h: 225,
    alt: "VoiceVertick AI voice bot prompt studio UI.",
    caption: "Voice AI Prompt Studio",
    app: "VoiceVertick AI",
  },
  {
    src: "/projects/home/voicevertick-crm.webp",
    sm: "/projects/home/voicevertick-crm-sm.webp",
    w: 400,
    h: 225,
    alt: "AI sales call CRM log and booking leads table.",
    caption: "Lead Booking CRM",
    app: "VoiceVertick AI",
  },
  {
    src: "/projects/home/voicevertick-analytics.webp",
    sm: "/projects/home/voicevertick-analytics-sm.webp",
    w: 400,
    h: 225,
    alt: "Live call volume and client usage charts page.",
    caption: "Live Call Analytics",
    app: "VoiceVertick AI",
  },
  {
    src: "/projects/home/voicevertick-voices.webp",
    sm: "/projects/home/voicevertick-voices-sm.webp",
    w: 400,
    h: 225,
    alt: "VoiceVertick Tamil and Hindi voice picker UI.",
    caption: "Tamil & Hindi Voices",
    app: "VoiceVertick AI",
  },
  {
    src: "/projects/home/flatsms-pairing.webp",
    sm: "/projects/home/flatsms-pairing-sm.webp",
    w: 400,
    h: 225,
    alt: "Android phone QR pairing for SMS alerts API.",
    caption: "Android SIM QR Pair",
    app: "FlatSMS Gateway",
  },
  {
    src: "/projects/home/flatsms-messages.webp",
    sm: "/projects/home/flatsms-messages-sm.webp",
    w: 400,
    h: 225,
    alt: "Live OTP and SMS send log view.",
    caption: "OTP & SMS Queue Log",
    app: "FlatSMS Gateway",
  },
  {
    src: "/projects/home/flatsms-webhooks.webp",
    sm: "/projects/home/flatsms-webhooks-sm.webp",
    w: 400,
    h: 225,
    alt: "Webhook report for live SMS logs.",
    caption: "Real-Time Webhooks",
    app: "FlatSMS Gateway",
  },
  {
    src: "/projects/home/flatsms-docs.webp",
    sm: "/projects/home/flatsms-docs-sm.webp",
    w: 400,
    h: 225,
    alt: "FlatSMS REST API docs in web browser view.",
    caption: "REST API Guide",
    app: "FlatSMS Gateway",
  },
];

const mobileScreens = [
  {
    src: "/projects/home/myshop-mobile-sales.webp",
    sm: "/projects/home/myshop-mobile-sales-sm.webp",
    w: 239,
    h: 428,
    smW: 159,
    alt: "MyShop mobile daily store profit and sales app.",
    caption: "Daily Sales Dashboard",
    app: "MyShop POS",
  },
  {
    src: "/projects/home/myshop-mobile-pos.webp",
    sm: "/projects/home/myshop-mobile-pos-sm.webp",
    w: 239,
    h: 428,
    smW: 159,
    alt: "Offline barcode billing screen for retail shops.",
    caption: "Offline Barcode Billing",
    app: "MyShop POS",
  },
  {
    src: "/projects/home/myshop-mobile-receipt.webp",
    sm: "/projects/home/myshop-mobile-receipt-sm.webp",
    w: 239,
    h: 428,
    smW: 159,
    alt: "Bluetooth thermal GST bill print test screen.",
    caption: "Thermal GST Receipt",
    app: "MyShop POS",
  },
  {
    src: "/projects/home/myshop-inventory.webp",
    sm: "/projects/home/myshop-inventory-sm.webp",
    w: 239,
    h: 428,
    smW: 159,
    alt: "Real-time wholesale stock tracker in Flutter.",
    caption: "Wholesale Stock Sync",
    app: "MyShop POS",
  },
  {
    src: "/projects/home/myshop-khata.webp",
    sm: "/projects/home/myshop-khata-sm.webp",
    w: 239,
    h: 428,
    smW: 159,
    alt: "WhatsApp customer Khata credit balance tool.",
    caption: "WhatsApp Khata Dues",
    app: "MyShop POS",
  },
  {
    src: "/projects/home/myshop-profit.webp",
    sm: "/projects/home/myshop-profit-sm.webp",
    w: 239,
    h: 428,
    smW: 159,
    alt: "Store expense and margin profit report screen.",
    caption: "Store Profit & Margin",
    app: "MyShop POS",
  },
  {
    src: "/projects/home/mayiliragu-home.webp",
    sm: "/projects/home/mayiliragu-home-sm.webp",
    w: 193,
    h: 428,
    smW: 128,
    alt: "Mayiliragu exam prep home screen in Flutter.",
    caption: "Student Study Home",
    app: "Mayiliragu LMS",
  },
  {
    src: "/projects/home/mayiliragu-exam.webp",
    sm: "/projects/home/mayiliragu-exam-sm.webp",
    w: 193,
    h: 428,
    smW: 128,
    alt: "Timed online mock test screen in Flutter LMS.",
    caption: "Timed Online Mock Test",
    app: "Mayiliragu LMS",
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
          Save time and fix Excel billing errors fast. I build clean mobile apps, web sites, offline POS tools, and AI bots in 2 to 8 weeks. You keep 100% code ownership.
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
                I build fast mobile apps, clean web sites, and custom billing software for firms and startups.
              </p>
              <p className={styles.introDesc}>
                With 3 years of real work, I have shipped 15+ live apps on Google Play and AWS. Web sites start at ₹20,000 in 2–3 weeks. Mobile apps ship in 4–8 weeks. See{" "}
                <Link href="/freelance-flutter-developer" className={styles.inlineLink}>Flutter app development</Link>,{" "}
                <Link href="/pricing" className={styles.inlineLink}>cost tool</Link>,{" "}
                <Link href="/web-developer-karur" className={styles.inlineLink}>web design in Karur</Link>, or custom ERP in{" "}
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
                <ul className={styles.checkList} style={{ gridTemplateColumns: "1fr", gap: "0.35rem", marginTop: "0.85rem", fontSize: "0.84rem" }}>
                  {svc.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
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
                      srcSet={`${p.imageSm} 280w, ${p.image} ${p.width}w`}
                      sizes="(max-width: 768px) 90vw, 400px"
                      alt={p.imageAlt}
                      width={p.width}
                      height={p.height}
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
                  <ul className={styles.checkList} style={{ gridTemplateColumns: "1fr", gap: "0.35rem", margin: "0 0 1rem 0", fontSize: "0.84rem" }}>
                    {p.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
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

        <div className={styles.screensWrap}>
          <div className={styles.screensGroup}>
            <div className={styles.screensHeader}>
              <h3 className={styles.screensSubTitle}>Web &amp; AI SaaS Dashboards</h3>
              <span className={styles.screensMeta}>Next.js • React • Node.js • WebSockets</span>
            </div>
            <div className={styles.screensGridWide}>
              {wideScreens.map((shot) => (
                <figure key={shot.src} className={styles.screenCard}>
                  <div className={styles.screenFrameWide}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shot.src}
                      srcSet={`${shot.sm} 280w, ${shot.src} ${shot.w}w`}
                      sizes="(max-width: 560px) 92vw, (max-width: 1024px) 46vw, 310px"
                      alt={shot.alt}
                      width={shot.w}
                      height={shot.h}
                      loading="lazy"
                      className={styles.screenImgWide}
                    />
                  </div>
                  <figcaption className={styles.screenCaption}>
                    {shot.caption}
                    <div className={styles.screenTag}>{shot.app}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className={styles.screensGroup}>
            <div className={styles.screensHeader}>
              <h3 className={styles.screensSubTitle}>Mobile App Screens (Flutter)</h3>
              <span className={styles.screensMeta}>Android • iOS • Offline SQLite • Thermal Print</span>
            </div>
            <div className={styles.screensGridTall}>
              {mobileScreens.map((shot) => (
                <figure key={shot.src} className={styles.screenCard}>
                  <div className={styles.screenFrameTall}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shot.src}
                      srcSet={`${shot.sm} ${shot.smW}w, ${shot.src} ${shot.w}w`}
                      sizes="(max-width: 560px) 44vw, 185px"
                      alt={shot.alt}
                      width={shot.w}
                      height={shot.h}
                      loading="lazy"
                      className={styles.screenImgTall}
                    />
                  </div>
                  <figcaption className={styles.screenCaption}>
                    {shot.caption}
                    <div className={styles.screenTag}>{shot.app}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────── MY PROCESS & DELIVERABLES ─────────── */}
      <section className={styles.whySection} style={{ paddingTop: "1rem" }}>
        <div className={styles.whyCard}>
          <h2 className={styles.whyTitle}>Who I Am</h2>
          <p style={{ color: "#d4d4d8", fontSize: "0.98rem", lineHeight: 1.65, maxWidth: "820px", marginBottom: "1rem" }}>
            I am Sathish G, a full-stack developer and mobile app builder based in Tamil Nadu, India. You work right with me from the first call to launch day. There are no sales middlemen, no monthly seat fees, and you see real working builds every week.
          </p>
          <p style={{ color: "#d4d4d8", fontSize: "0.96rem", lineHeight: 1.65, maxWidth: "820px", marginBottom: "1.5rem" }}>
            Every web site, phone app, browser tool, and offline store POS is built for speed and clean daily work. From GST billing and stock sync to client booking and smart bots, I build software tools that help real shops and teams save hours each day.
          </p>
          <p style={{ color: "#a3e635", fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.75rem" }}>How We Build Your Software</p>
          <ol className={styles.processList}>
            {processSteps.map((step) => (
              <li key={step.num} className={styles.processStep}>
                <span className={styles.processNum}>STEP {step.num}</span>
                <span className={styles.processTitle} style={{ display: "block" }}>{step.title}</span>
                <p className={styles.processDesc}>{step.desc}</p>
              </li>
            ))}
          </ol>
          <p style={{ color: "#a3e635", fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.75rem" }}>Every Project Includes</p>
          <ul className={styles.checkList} style={{ marginBottom: "1.75rem" }}>
            {projectIncludes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p style={{ color: "#a3e635", fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.75rem" }}>Starting Budgets &amp; Timelines (India)</p>
          <div style={{ overflowX: "auto", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", marginBottom: "1.75rem" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.92rem", color: "#e4e4e7" }}>
              <thead>
                <tr style={{ background: "rgba(163, 230, 53, 0.1)", color: "#a3e635", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
                  <th style={{ padding: "0.75rem 1rem" }}>Service</th>
                  <th style={{ padding: "0.75rem 1rem" }}>Starting Price</th>
                  <th style={{ padding: "0.75rem 1rem" }}>Launch Time</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.7rem 1rem", fontWeight: 600 }}>Web Site (Next.js SEO)</td>
                  <td style={{ padding: "0.7rem 1rem", color: "#a3e635" }}>₹20,000+</td>
                  <td style={{ padding: "0.7rem 1rem" }}>2 – 3 weeks</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.7rem 1rem", fontWeight: 600 }}>Offline GST Billing POS</td>
                  <td style={{ padding: "0.7rem 1rem", color: "#a3e635" }}>₹25,000+</td>
                  <td style={{ padding: "0.7rem 1rem" }}>2 – 4 weeks</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.7rem 1rem", fontWeight: 600 }}>Flutter Mobile App</td>
                  <td style={{ padding: "0.7rem 1rem", color: "#a3e635" }}>₹45,000+</td>
                  <td style={{ padding: "0.7rem 1rem" }}>4 – 8 weeks</td>
                </tr>
                <tr>
                  <td style={{ padding: "0.7rem 1rem", fontWeight: 600 }}>Custom ERP &amp; AI Bots</td>
                  <td style={{ padding: "0.7rem 1rem", color: "#a3e635" }}>₹65,000+ (AI from ₹35k)</td>
                  <td style={{ padding: "0.7rem 1rem" }}>4 – 12 weeks</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p style={{ color: "#a3e635", fontSize: "1.05rem", fontWeight: 700, marginBottom: "0.75rem" }}>Direct Engineer vs Software Agency</p>
          <div style={{ overflowX: "auto", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.92rem", color: "#e4e4e7" }}>
              <thead>
                <tr style={{ background: "rgba(163, 230, 53, 0.1)", color: "#a3e635", borderBottom: "1px solid rgba(255,255,255,0.12)" }}>
                  <th style={{ padding: "0.75rem 1rem" }}>Factor</th>
                  <th style={{ padding: "0.75rem 1rem" }}>Sathish G (Direct)</th>
                  <th style={{ padding: "0.75rem 1rem" }}>Typical Agency</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.7rem 1rem", fontWeight: 600 }}>Who builds your code</td>
                  <td style={{ padding: "0.7rem 1rem", color: "#a3e635" }}>Senior engineer direct</td>
                  <td style={{ padding: "0.7rem 1rem" }}>Junior staff via manager</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                  <td style={{ padding: "0.7rem 1rem", fontWeight: 600 }}>Code ownership</td>
                  <td style={{ padding: "0.7rem 1rem", color: "#a3e635" }}>100% yours on GitHub</td>
                  <td style={{ padding: "0.7rem 1rem" }}>Vendor lock-in fees</td>
                </tr>
                <tr>
                  <td style={{ padding: "0.7rem 1rem", fontWeight: 600 }}>Weekly check-in</td>
                  <td style={{ padding: "0.7rem 1rem", color: "#a3e635" }}>Real APK &amp; live test site</td>
                  <td style={{ padding: "0.7rem 1rem" }}>Slide decks only</td>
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
                Built the Judah Food 3-app suite with Flutter and Socket.io. Also built client SaaS portals with Node.js and PostgreSQL.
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
                Built cross-platform apps (Virtual to Live, Ovantica, lalassa) with live Maps, Firebase sync, and safe checkout flows.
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
                Built MyShop Grocery POS with offline SQLite sync, Premium Parts ERP, and Mayiliragu Academy study apps.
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
                  One senior engineer builds your Flutter app, Next.js web site, Node.js API,{" "}
                  <Link href="/services/ai-automation" style={{ color: "#a3e635", textDecoration: "underline" }}>AI tools</Link>, and AWS cloud setup end to end.
                </p>
              </div>

              <div className={styles.whyItem}>
                <div className={styles.whyItemHeader}>
                  <span className={styles.whyIcon}>🚀</span>
                  <h3 className={styles.whyItemTitle}>Real Live Proof</h3>
                </div>
                <p className={styles.whyItemDesc}>
                  Every listed system is live now. Over 1,000 daily users rely on these apps for food orders, study, and billing.
                </p>
              </div>

              <div className={styles.whyItem}>
                <div className={styles.whyItemHeader}>
                  <span className={styles.whyIcon}>🎯</span>
                  <h3 className={styles.whyItemTitle}>Fast API Speed</h3>
                </div>
                <p className={styles.whyItemDesc}>
                  Clean database indexes, smart Redis cache layers, and fast server queries keep screens snappy under load.
                </p>
              </div>

              <div className={styles.whyItem}>
                <div className={styles.whyItemHeader}>
                  <span className={styles.whyIcon}>📱</span>
                  <h3 className={styles.whyItemTitle}>Store Launch Help</h3>
                </div>
                <p className={styles.whyItemDesc}>
                  I guide your product from early mockups right to Google Play, App Store, and live site release.
                </p>
              </div>

              <div className={styles.whyItem}>
                <div className={styles.whyItemHeader}>
                  <span className={styles.whyIcon}>🤝</span>
                  <h3 className={styles.whyItemTitle}>Direct Client Chat</h3>
                </div>
                <p className={styles.whyItemDesc}>
                  Talk right to the builder every day. Get quick test links with zero middleman wait.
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
              <h3 className={styles.whyItemTitle}>How much does an app or web site cost?</h3>
              <p className={styles.whyItemDesc}>
                Web sites start at ₹20,000. Offline billing POS starts at ₹25,000. Mobile apps start at ₹45,000, and custom ERP starts at ₹65,000 with zero monthly fees. Try the{" "}
                <Link href="/pricing" className={styles.inlineLink}>India price tool</Link>.
              </p>
            </div>
            <div className={styles.whyItem}>
              <h3 className={styles.whyItemTitle}>How fast can we launch my product?</h3>
              <p className={styles.whyItemDesc}>
                Web sites and store billing apps ship in 2 to 3 weeks. Full Flutter and Node.js apps ship in 4 to 8 weeks with weekly test builds.
              </p>
            </div>
            <div className={styles.whyItem}>
              <h3 className={styles.whyItemTitle}>Do I keep full rights to the code?</h3>
              <p className={styles.whyItemDesc}>
                Yes. Your GitHub repo, cloud host, database, and Play Store account stay 100% yours with zero lock-in.
              </p>
            </div>
            <div className={styles.whyItem}>
              <h3 className={styles.whyItemTitle}>Can shop billing work with no Wi-Fi?</h3>
              <p className={styles.whyItemDesc}>
                Yes. Local SQLite storage and thermal receipt printing keep billing fast offline and sync when internet returns. See{" "}
                <Link href="/grocery-billing-software-india" className={styles.inlineLink}>offline POS billing</Link>.
              </p>
            </div>
            <div className={styles.whyItem}>
              <h3 className={styles.whyItemTitle}>Do you serve Karur, Coimbatore &amp; all India?</h3>
              <p className={styles.whyItemDesc}>
                Yes. On-site visits cover{" "}
                <Link href="/app-developer-karur" className={styles.inlineLink}>Karur</Link>,{" "}
                <Link href="/erp-software-developer-coimbatore" className={styles.inlineLink}>Coimbatore</Link>, and{" "}
                <Link href="/garment-erp-software-tirupur" className={styles.inlineLink}>Tiruppur</Link>. Remote work covers all India and global clients.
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
            <p className={styles.ctaText}>Need a mobile app, fast web site, or offline billing tool? Chat directly with me to get a clear plan, fixed cost, and launch date.</p>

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
