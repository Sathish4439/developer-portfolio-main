import type { Metadata } from "next";
import Link from "next/link";
import styles from "../flutter-state-management-bloc-provider/page.module.css";

export const metadata: Metadata = {
  title: "Sub-800ms Voice AI Telephony with Twilio & Node.js",
  description:
    "How to stream bidirectional Twilio audio over Node.js WebSockets to STT, LLMs, and low-latency TTS with per-second usage ledger billing.",
  alternates: {
    canonical: "https://www.sathishdev.in/blogs/voice-ai-telephony-twilio-nodejs",
  },
  openGraph: {
    title: "Sub-800ms Voice AI Telephony with Twilio & Node.js",
    description:
      "How to stream bidirectional Twilio audio over Node.js WebSockets to STT, LLMs, and low-latency TTS with per-second usage ledger billing.",
    url: "https://www.sathishdev.in/blogs/voice-ai-telephony-twilio-nodejs",
    siteName: "Sathish G",
    type: "article",
    images: [{ url: "https://www.sathishdev.in/og-banner.jpg", width: 1200, height: 630 }],
  },
};

export default function VoiceAiTelephonyBlog() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Sub-800ms Voice AI Telephony with Twilio Media Streams & Node.js",
            "description":
              "Production architecture for bidirectional WebSocket audio streaming, barge-in cancellation, LLM streaming, and per-second double-entry billing.",
            "author": {
              "@type": "Person",
              "name": "Sathish G",
              "url": "https://www.sathishdev.in",
            },
            "publisher": {
              "@type": "Person",
              "name": "Sathish G",
              "url": "https://www.sathishdev.in",
            },
            "datePublished": "2026-12-12",
            "url": "https://www.sathishdev.in/blogs/voice-ai-telephony-twilio-nodejs",
          }),
        }}
      />

      <div className={styles.container}>
        <div className={styles.backLinkWrap}>
          <Link href="/blogs" className={styles.backLink}>
            <span className={styles.backIcon}>&larr;</span>
            <span className={styles.backText}>Back to Blogs</span>
          </Link>
        </div>

        <div className={styles.badge}>VOICE AI &amp; TELEPHONY ARCHITECTURE</div>
        <h1 className={styles.title}>
          SUB-800MS VOICE AI TELEPHONY WITH TWILIO MEDIA STREAMS &amp; NODE.JS
        </h1>

        <div className={styles.metaRow}>
          <span>Published: Dec 2026</span>
          <span>&bull;</span>
          <span>7 min read</span>
          <span>&bull;</span>
          <span>By Sathish G</span>
        </div>

        <article className={styles.articleBody}>
          <div
            style={{
              background: "rgba(163, 230, 53, 0.06)",
              border: "1px solid rgba(163, 230, 53, 0.25)",
              borderRadius: "10px",
              padding: "1rem 1.25rem",
              marginBottom: "1.5rem",
            }}
          >
            <strong style={{ color: "#a3e635" }}>Quick Answer:</strong>{" "}
            Achieving human-like (&lt;800ms) Voice AI calls requires eliminating turn-based REST hops: pipe Twilio&apos;s <code>mulaw 8kHz</code> WebSocket frames straight to streaming STT, token-stream into your LLM, and push sentence-chunked TTS frames back over the same WebSocket with instant barge-in clearing.
          </div>

          <p>
            Most early Voice AI prototypes feel robotic because they record a full utterance, upload an audio file over HTTP, wait for a full LLM completion, and then synthesize speech sequentially. That easily crosses 2.5–4 seconds of dead air. If you are building a commercial{" "}
            <Link href="/services/saas-development" style={{ color: "#a3e635", textDecoration: "underline" }}>multi-tenant SaaS platform</Link>{" "}
            with a{" "}
            <Link href="/nodejs-developer" style={{ color: "#a3e635", textDecoration: "underline" }}>Node.js WebSocket backend</Link>, streaming media frames changes everything.
          </p>

          <h2>1. Bidirectional Twilio Media Streams in Node.js</h2>
          <p>
            Start calls with TwiML <code>&lt;Connect&gt;&lt;Stream&gt;</code> pointing to a persistent Node.js <code>ws</code> server. Each incoming <code>media</code> event carries base64-encoded 20ms audio frames tagged by <code>streamSid</code>.
          </p>
          <pre>{`ws.on("message", (raw) => {
  const msg = JSON.parse(raw.toString());
  if (msg.event === "media") sttSocket.send(Buffer.from(msg.media.payload, "base64"));
  if (msg.event === "start") session.streamSid = msg.start.streamSid;
});`}</pre>

          <h2>2. Barge-In Handling &amp; Sentence-Level TTS Streaming</h2>
          <p>
            When the caller interrupts mid-sentence, immediately send a Twilio <code>clear</code> event for the active <code>streamSid</code> and abort the in-flight TTS stream so the agent stops talking within milliseconds.
          </p>

          <h2>3. Per-Second Double-Entry Usage Ledgers</h2>
          <p>
            For commercial SaaS deployments, never trust floating-point wallet balances. Record call start/stop timestamps in PostgreSQL via Prisma transactions and append immutable debit/credit ledger entries per call second.
          </p>

          <h2>Build Your Voice AI Platform</h2>
          <p>
            Explore this architecture in production in my{" "}
            <Link href="/work/voice-vertick" style={{ color: "#a3e635", textDecoration: "underline" }}>
              VoiceVertick AI Case Study
            </Link>
            . Need a{" "}
            <Link href="/nodejs-developer" style={{ color: "#a3e635", textDecoration: "underline" }}>
              Node.js &amp; Voice AI backend engineer
            </Link>{" "}
            for your startup?{" "}
            <Link href="/contact" style={{ color: "#a3e635", textDecoration: "underline" }}>
              Book a scoping call
            </Link>.
          </p>
        </article>
      </div>
    </main>
  );
}
