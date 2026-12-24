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
    q: "Can you build an AI calling agent with an Indian phone number (+91)?",
    a: "Yes. Proven in VoiceVertick AI, I connect Node.js WebSockets and Twilio / Indian telephony trunks to low-latency Indic STT (Tamil, Tanglish, Hindi, English) and Cartesia TTS so your AI calling agent handles inbound support or outbound real estate, sales, and service calls naturally in under 800ms.",
  },
  {
    q: "What is the AI calling agent & WhatsApp chatbot cost in India?",
    a: "A custom RAG website chatbot or WhatsApp Business API chatbot with lead capture starts around ₹35,000–₹65,000 (2–3 weeks). Multi-channel AI voicebots or real estate AI calling agent platforms with CRM qualification and usage billing range from ₹80,000–₹2,50,000+. You own the codebase and pay API providers directly.",
  },
  {
    q: "Can you integrate WhatsApp billing software & payment reminders?",
    a: "Yes. Using Meta WhatsApp Business Cloud API + Razorpay/UPI webhooks (as shipped in MyShop POS & WhatsApp automation), your billing software automatically sends GST invoice PDFs, customer Khata ledger reminders, order alerts, and payment links right inside WhatsApp.",
  },
  {
    q: "Is business data safe with custom AI customer support bots?",
    a: "Yes. Instead of dumping company records into public chat interfaces, your catalogs and SOP PDFs are indexed into dedicated vector storage (Qdrant or pgvector) behind role-based auth with strict retrieval prompts and human-handoff guardrails.",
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
              <h3 className={styles.cardTitle}>AI Calling Agent (Indian Number + Multilingual)</h3>
              <p className={styles.cardDesc}>
                Inbound &amp; outbound AI voicebots for real estate follow-ups, booking confirmation, and customer support in Tamil, Tanglish, Hindi &amp; English — sub-800ms latency via Twilio Media Streams, Sarvam AI, and Cartesia TTS.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>Private RAG Chatbot for Website &amp; Support</h3>
              <p className={styles.cardDesc}>
                Custom AI customer support chatbot trained on your product catalogs, pricing, and policy PDFs using Qdrant vector search, SSE streaming, and verifiable source citations.
              </p>
            </div>
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>WhatsApp Chatbot, Billing &amp; Payment API</h3>
              <p className={styles.cardDesc}>
                Automated order confirmations, UPI/Razorpay payment links, GST invoice PDF dispatch, and billing software WhatsApp integration built over Meta Business Cloud APIs.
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
