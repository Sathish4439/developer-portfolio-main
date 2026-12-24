import type { Metadata } from "next";
import Link from "next/link";
import styles from "../saas-development/page.module.css";
import RelatedItems from "../../../components/RelatedItems";

export const metadata: Metadata = {
  title: "AI Automation, Voice AI & Chatbot India | Sathish G",
  description:
    "Custom AI automation services across India: Voice AI calling agents, RAG PDF chatbots, and WhatsApp Business API workflows. View VoiceVertick AI case study.",
  alternates: {
    canonical: "https://www.sathishdev.in/services/ai-automation",
  },
  openGraph: {
    title: "AI Automation, Voice AI & Chatbot Development India | Sathish G",
    description:
      "Production AI systems built for Indian businesses & startups: sub-800ms Voice AI telephony, RAG document chatbots, and automated WhatsApp workflows.",
    url: "https://www.sathishdev.in/services/ai-automation",
    siteName: "Sathish G",
    type: "website",
    images: [
      {
        url: "https://www.sathishdev.in/projects/voicevertick/08_call_intelligence_hub.png",
        width: 1920,
        height: 1080,
        alt: "AI Automation & Voice AI Engineering — Sathish G",
      },
    ],
  },
};

const faqs = [
  {
    q: "What AI automation systems can you build for my business?",
    a: "I build practical, revenue-focused AI systems: autonomous Voice AI calling & lead qualification agents (supporting Tamil, Tanglish, Hindi, and English), private RAG chatbots trained on your PDFs/catalogs/SOPs with source citations, and WhatsApp Business API workflows connected directly to your CRM or billing ERP.",
  },
  {
    q: "How fast is the Voice AI response time on phone calls?",
    a: "Using bidirectional Twilio Media Streams WebSockets, Sarvam AI / Deepgram streaming STT, and Cartesia Sonic TTS — proven in VoiceVertick AI — turnaround latency stays under 800ms so callers have a natural conversation without awkward pauses.",
  },
  {
    q: "How much does an AI chatbot or automation workflow cost in India?",
    a: "A focused RAG website chatbot or WhatsApp automation flow typically starts around ₹35,000–₹65,000 (2–3 weeks). Multi-channel Voice AI + CRM qualification platforms range from ₹80,000–₹3,20,000+ depending on telephony volume and integrations. You own the codebase and pay API providers directly with zero markup.",
  },
  {
    q: "Is business data safe with custom AI chatbots?",
    a: "Yes. Instead of dumping company records into public chat interfaces, your documents are indexed into dedicated vector storage (Qdrant or pgvector) behind role-based auth with strict retrieval prompts and human-handoff guardrails.",
  },
];

export default function AiAutomationServicePage() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "AI Automation, Voice AI & Chatbot Development India",
              "serviceType": "Custom AI Agent & Workflow Automation Engineering",
              "description":
                "End-to-end engineering for Voice AI telephony agents, RAG knowledge chatbots, WhatsApp Cloud API automation, and CRM workflow integrations across India.",
              "provider": {
                "@type": "Person",
                "name": "Sathish G",
                "url": "https://www.sathishdev.in",
              },
              "areaServed": [
                { "@type": "Country", "name": "India" },
                { "@type": "AdministrativeArea", "name": "Tamil Nadu" },
                { "@type": "City", "name": "Coimbatore" },
                { "@type": "City", "name": "Karur" },
                { "@type": "City", "name": "Chennai" },
                { "@type": "City", "name": "Bengaluru" },
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "WebPage",
              "name": "AI Automation, Voice AI & Chatbot Development India",
              "url": "https://www.sathishdev.in/services/ai-automation",
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqs.map((item) => ({
                "@type": "Question",
                "name": item.q,
                "acceptedAnswer": { "@type": "Answer", "text": item.a },
              })),
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.sathishdev.in" },
                { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.sathishdev.in/services" },
                { "@type": "ListItem", "position": 3, "name": "AI Automation", "item": "https://www.sathishdev.in/services/ai-automation" },
              ],
            },
          ]),
        }}
      />

      <div className={styles.container}>
        <div className={styles.backLinkWrap}>
          <Link href="/services" className={styles.backLink}>
            <span className={styles.backIcon}>&larr;</span>
            <span className={styles.backText}>Back to Services</span>
          </Link>
        </div>

        <section className={styles.hero}>
          <span className={styles.badge}>AI AGENTS, VOICE AI &amp; AUTOMATION</span>
          <h1 className={styles.title}>AI Automation, Voice AI &amp; Chatbot Development in India</h1>
          <p className={styles.lead}>
            Turn slow manual support calls, repeated WhatsApp inquiries, and scattered PDFs into reliable software systems. I build custom Voice AI agents, private RAG chatbots, and CRM/ERP automations that integrate cleanly with your existing operations.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", marginTop: "1.5rem" }}>
            <Link href="/work/voice-vertick" className={styles.ctaBtn} style={{ marginTop: 0 }}>
              View VoiceVertick AI Case Study &rarr;
            </Link>
            <Link
              href="/pricing"
              style={{
                display: "inline-block",
                border: "1px solid rgba(163, 230, 53, 0.45)",
                color: "#a3e635",
                fontWeight: 700,
                padding: "0.85rem 1.75rem",
                borderRadius: "9999px",
                textDecoration: "none",
              }}
            >
              Estimate AI Project Cost &rarr;
            </Link>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>AI Systems Built for Real Business Workflows</h2>
          <div className={styles.grid}>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Voice AI Calling &amp; Qualification</h3>
              <p className={styles.cardDesc}>
                Inbound and outbound AI phone agents powered by Node.js WebSockets, Twilio Media Streams, Sarvam AI Indic speech models (Tamil, Tanglish, Hindi, English), and Cartesia TTS — delivering sub-800ms response speed and automated lead scorecards.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Private RAG Document Chatbots</h3>
              <p className={styles.cardDesc}>
                Answer customer or team questions accurately from product catalogs, invoices, or policy PDFs using Qdrant vector search, streaming SSE responses, and direct source citations that eliminate hallucinations.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>WhatsApp Business API Automation</h3>
              <p className={styles.cardDesc}>
                Automated order confirmations, payment reminders, invoice PDF dispatch, and smart lead triage built over Meta Business Cloud APIs — connected straight to your Node.js backend, Flutter app, or billing ERP.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Custom ERP &amp; CRM Integrations</h3>
              <p className={styles.cardDesc}>
                AI is only useful when it updates real records. Every agent connects via secure PostgreSQL/Prisma APIs, BullMQ background queues, and webhooks into your sales CRM,{" "}
                <Link href="/erp-software-developer-coimbatore" style={{ color: "#a3e635", textDecoration: "underline" }}>
                  custom billing ERP
                </Link>
                , or{" "}
                <Link href="/nodejs-developer" style={{ color: "#a3e635", textDecoration: "underline" }}>
                  Node.js SaaS backend
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
          {faqs.map((item) => (
            <div key={item.q} className={styles.faqItem}>
              <div className={styles.faqQ}>{item.q}</div>
              <div className={styles.faqA}>{item.a}</div>
            </div>
          ))}
        </section>

        <RelatedItems
          title="Live AI Proof &amp; Related Services"
          items={[
            {
              title: "VoiceVertick AI — Voice Telephony Platform",
              description: "Sub-800ms autonomous Voice AI agent platform with Sarvam AI Indic fluency and double-entry usage ledger.",
              href: "/work/voice-vertick",
            },
            {
              title: "App & Website Cost Estimator (India)",
              description: "Compare transparent INR/USD starting packages for AI agents, apps, websites, and custom ERPs.",
              href: "/pricing",
            },
            {
              title: "Node.js & Real-Time Backend Engineering",
              description: "WebSockets, BullMQ job queues, PostgreSQL schemas, and Docker AWS deployments powering AI workflows.",
              href: "/nodejs-developer",
            },
          ]}
        />

        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>Automate Support, Calls &amp; Leads with Custom AI</h2>
          <p style={{ color: "#d4d4d8", maxWidth: "620px", margin: "0 auto 1.5rem" }}>
            Share your workflow bottleneck — whether WhatsApp follow-ups, voice calls, or internal document search — and get an architecture &amp; budget plan in 24 hours.
          </p>
          <Link href="/contact" className={styles.ctaBtn}>
            Discuss Your AI Workflow &rarr;
          </Link>
        </div>
      </div>
    </main>
  );
}
