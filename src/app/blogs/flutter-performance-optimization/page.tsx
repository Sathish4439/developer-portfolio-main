import type { Metadata } from "next";
import Link from "next/link";
import styles from "../flutter-vs-react-native/page.module.css";
import AnimeReveal from "../../../components/AnimeReveal";

export const metadata: Metadata = {
  title: "Flutter Performance Optimization Guide | Sathish G",
  description:
    "Learn how to profile memory leaks, prevent unnecessary widget rebuilds, optimize image assets, and achieve smooth 60 FPS rendering in Flutter production apps.",
  alternates: {
    canonical: "https://www.sathishdev.in/blogs/flutter-performance-optimization",
  },
  openGraph: {
    title: "Flutter Performance Optimization Guide | Sathish G",
    description:
      "Actionable techniques for memory management, widget tree optimization, and smooth frame rendering in Flutter.",
    url: "https://www.sathishdev.in/blogs/flutter-performance-optimization",
  },
};

export default function FlutterPerformanceBlog() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Flutter Performance Optimization: The Complete Guide",
            "description": "Comprehensive guide to profiling memory, widget rebuilds, and frame rates in Flutter.",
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
            "url": "https://www.sathishdev.in/blogs/flutter-performance-optimization"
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

        <div className={styles.badge}>TECHNICAL ARTICLE</div>

        <AnimeReveal direction="fade" duration={800}>
          <h1 className={styles.title}>FLUTTER PERFORMANCE OPTIMIZATION: THE COMPLETE GUIDE</h1>
        </AnimeReveal>

        <div className={styles.meta}>
          <span>Published August 2026</span>
          <span>&bull;</span>
          <span>8 min read</span>
          <span>&bull;</span>
          <span>By Sathish G</span>
        </div>

        <article className={styles.articleBody}>
          <div style={{ background: "rgba(163, 230, 53, 0.06)", border: "1px solid rgba(163, 230, 53, 0.25)", borderRadius: "10px", padding: "1rem 1.25rem", marginBottom: "1.5rem" }}>
            <strong style={{ color: "#a3e635" }}>Quick Answer:</strong>{" "}
            To keep a Flutter app at 60–120 FPS, isolate rebuilds with targeted state selectors (BLoC/Provider) and <code>const</code> widgets, bound cached image memory with <code>memCacheWidth</code>/<code>memCacheHeight</code>, and profile UI vs. Raster threads in Flutter DevTools before optimizing.
          </div>

          <p>
            While Flutter provides 60 FPS performance out of the box, poorly structured state management, deep widget nesting, or unoptimized image caching can introduce UI jank and memory spikes. Here are practical strategies I use in production to keep Flutter apps buttery smooth.
          </p>

          <h2>1. Minimize Widget Rebuild Scope</h2>
          <p>
            The most common cause of frame drops is calling <code>setState()</code> high up in the widget hierarchy, forcing unnecessary rebuilds of child widgets. Always isolate stateful logic using targeted state managers like <code>Obx()</code> in GetX, <code>Selector</code> in Provider, or <code>const</code> constructors for static widgets.
          </p>

          <h2>2. Use const Constructors</h2>
          <p>
            Prefixing static widgets with the <code>const</code> keyword tells Dart to reuse existing instances in memory rather than creating new objects during build cycles. This dramatically reduces garbage collection workload.
          </p>

          <h2>3. Image Caching &amp; Resizing</h2>
          <p>
            Rendering high-resolution raw images in a small list view causes massive memory overhead. Use <code>cached_network_image</code> with explicit <code>memCacheWidth</code> and <code>memCacheHeight</code> bounds so images scale down in memory before rendering.
          </p>

          <h2>4. Profile with Flutter DevTools</h2>
          <p>
            Never guess performance bottlenecks. Use the <strong>Flutter Performance Profiler</strong> in DevTools to inspect frame rendering timelines (Raster vs UI thread latency) and locate slow build callbacks.
          </p>

          <h2>Frequently Asked Questions</h2>
          <h3>Why does my Flutter ListView lag when scrolling images?</h3>
          <p>
            Unbounded high-resolution images decode at full resolution on the UI/Raster thread. Setting <code>memCacheWidth</code> on <code>cached_network_image</code> and using <code>ListView.builder</code> eliminates frame drops.
          </p>
          <h3>When should I hire a specialist for a Flutter performance audit?</h3>
          <p>
            If your app drops below 60 FPS on mid-range Android phones, suffers memory crashes, or needs offline SQLite optimization, a focused 1-week audit usually resolves the root cause.
          </p>
        </article>

        {/* Contextual Lead Callout Box */}
        <div style={{
          background: "linear-gradient(135deg, rgba(163, 230, 53, 0.08) 0%, rgba(163, 230, 53, 0.02) 100%)",
          border: "1px solid rgba(163, 230, 53, 0.3)",
          borderRadius: "14px",
          padding: "1.5rem",
          margin: "2.5rem 0 1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span style={{ fontSize: "1.25rem" }}>⚡</span>
            <strong style={{ color: "#a3e635", fontSize: "1.1rem" }}>Need a Flutter App Audit or Full-Stack Development?</strong>
          </div>
          <p style={{ color: "#d4d4d8", fontSize: "0.95rem", lineHeight: "1.5", margin: 0 }}>
            If your mobile app is suffering from UI jank, slow load times, or you are looking to build a high-performance Flutter product from scratch, I can help. Compare{" "}
            <Link href="/blogs/flutter-state-management-bloc-provider" style={{ color: "#a3e635", textDecoration: "underline" }}>
              BLoC vs Provider state management
            </Link>
            , see 60 FPS offline-first rendering in the{" "}
            <Link href="/work/myshop-pos" style={{ color: "#a3e635", textDecoration: "underline" }}>
              MyShop POS Case Study
            </Link>
            , or explore{" "}
            <Link href="/flutter-app-development-coimbatore" style={{ color: "#a3e635", textDecoration: "underline" }}>
              Flutter app development in Coimbatore
            </Link>{" "}
            and{" "}
            <Link href="/freelance-flutter-developer" style={{ color: "#a3e635", textDecoration: "underline" }}>
              Freelance Flutter Development for Startups
            </Link>{" "}
            or{" "}
            <Link href="/full-stack-developer" style={{ color: "#a3e635", textDecoration: "underline" }}>
              Global Remote Full-Stack Engineering
            </Link>.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "0.5rem" }}>
            <Link
              href="/contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                backgroundColor: "#a3e635",
                color: "#000",
                fontWeight: "700",
                padding: "0.65rem 1.25rem",
                borderRadius: "8px",
                textDecoration: "none"
              }}
            >
              <span>Discuss Your Project &rarr;</span>
            </Link>
            <a
              href="https://wa.me/917868031207?text=Hi%20Sathish,%20I%20read%20your%20Flutter%20performance%20guide%20and%20would%20like%20to%20discuss%20a%20project"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                color: "#fff",
                fontWeight: "600",
                padding: "0.65rem 1.25rem",
                borderRadius: "8px",
                textDecoration: "none"
              }}
            >
              <span>Instant WhatsApp Chat</span>
            </a>
          </div>
        </div>

        <div className={styles.tags}>
          <span className={styles.tagPill}>#flutter</span>
          <span className={styles.tagPill}>#performance</span>
          <span className={styles.tagPill}>#dart</span>
          <span className={styles.tagPill}>#devtools</span>
        </div>
      </div>
    </main>
  );
}
