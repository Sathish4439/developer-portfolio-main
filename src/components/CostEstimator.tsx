"use client";

import { useState } from "react";
import Link from "next/link";

type ProjectTypeId = "website" | "flutter" | "pos_erp" | "saas" | "ai_agent";
type ScaleId = "starter" | "growth" | "enterprise";
type Currency = "INR" | "USD";

interface ProjectOption {
  id: ProjectTypeId;
  label: string;
  tagline: string;
  timelineWeeks: Record<ScaleId, string>;
  inrRange: Record<ScaleId, [number, number]>;
  usdRange: Record<ScaleId, [number, number]>;
  deliverables: Record<ScaleId, string[]>;
}

const PROJECT_OPTIONS: ProjectOption[] = [
  {
    id: "website",
    label: "Business Website / Next.js Web App",
    tagline: "SEO-ready landing site, lead generation portal, or custom web dashboard",
    timelineWeeks: { starter: "2 weeks", growth: "3–5 weeks", enterprise: "6–10 weeks" },
    inrRange: {
      starter: [20000, 35000],
      growth: [45000, 85000],
      enterprise: [95000, 180000],
    },
    usdRange: {
      starter: [350, 600],
      growth: [750, 1400],
      enterprise: [1600, 3200],
    },
    deliverables: {
      starter: [
        "Responsive Next.js SSR pages (Home, Services, Contact)",
        "Technical SEO, JSON-LD schema & fast Core Web Vitals",
        "WhatsApp + Email lead capture & SSL deployment",
      ],
      growth: [
        "Multi-page SEO architecture + dynamic CMS / blog",
        "Admin dashboard, PostgreSQL/Supabase backend & role auth",
        "Payment gateway (Razorpay / Stripe) & analytics events",
      ],
      enterprise: [
        "Custom SaaS / customer portal with RBAC & REST APIs",
        "High-traffic AWS / Vercel deployment & automated CI/CD",
        "100% GitHub source code ownership + 30-day warranty",
      ],
    },
  },
  {
    id: "flutter",
    label: "Android & iOS Mobile App (Flutter)",
    tagline: "Single-codebase mobile app for customer ordering, booking, or field teams",
    timelineWeeks: { starter: "3–4 weeks", growth: "5–8 weeks", enterprise: "9–14 weeks" },
    inrRange: {
      starter: [45000, 75000],
      growth: [90000, 175000],
      enterprise: [185000, 350000],
    },
    usdRange: {
      starter: [800, 1300],
      growth: [1500, 2900],
      enterprise: [3200, 6000],
    },
    deliverables: {
      starter: [
        "Clean Flutter Android APK / Play Store release build",
        "OTP / Firebase login, catalog & REST API integration",
        "Push notifications & WhatsApp support hooks",
      ],
      growth: [
        "Android + iOS Flutter apps + React admin panel",
        "Node.js + PostgreSQL backend & Razorpay/Stripe checkout",
        "Play Store + App Store publishing support",
      ],
      enterprise: [
        "Multi-app ecosystem (Customer + Vendor/Rider + Admin)",
        "Live GPS tracking (Socket.io), Redis queues & offline sync",
        "AWS EC2 Docker deployment + 100% IP transfer",
      ],
    },
  },
  {
    id: "pos_erp",
    label: "Billing POS, Inventory & Custom ERP",
    tagline: "GST invoicing, offline billing, textile/mill workflow, barcode & stock ledger",
    timelineWeeks: { starter: "2–3 weeks", growth: "4–7 weeks", enterprise: "8–12 weeks" },
    inrRange: {
      starter: [25000, 45000],
      growth: [65000, 125000],
      enterprise: [140000, 280000],
    },
    usdRange: {
      starter: [400, 750],
      growth: [1100, 2100],
      enterprise: [2400, 4800],
    },
    deliverables: {
      starter: [
        "Offline-first GST billing & thermal ESC/POS receipt print",
        "Barcode scan, product stock tracking & daily profit reports",
        "Zero recurring per-user monthly license fees",
      ],
      growth: [
        "Multi-counter sync + supplier purchase & Khata ledger",
        "WhatsApp PDF invoice / balance reminders & Tally CSV export",
        "Desktop Windows / Android tablet + cloud backup",
      ],
      enterprise: [
        "Full factory/textile ERP (job cards, dying/weaving, dispatch)",
        "Multi-branch warehouse stock, payroll & role permissions",
        "Dedicated training + source code ownership",
      ],
    },
  },
  {
    id: "saas",
    label: "SaaS Platform & Node.js Backend",
    tagline: "Multi-tenant web product, API platform, or subscription software",
    timelineWeeks: { starter: "4–5 weeks", growth: "6–9 weeks", enterprise: "10–16 weeks" },
    inrRange: {
      starter: [65000, 110000],
      growth: [120000, 220000],
      enterprise: [250000, 480000],
    },
    usdRange: {
      starter: [1100, 1800],
      growth: [2000, 3600],
      enterprise: [4200, 8000],
    },
    deliverables: {
      starter: [
        "Next.js frontend + Node.js/PostgreSQL Prisma API",
        "Auth, organization workspaces & basic plan billing",
        "Dockerized cloud deploy + clean Git repository",
      ],
      growth: [
        "Multi-tenant RBAC, Razorpay/Stripe webhooks & metering",
        "BullMQ background jobs, email/WhatsApp alerts & audit logs",
        "Automated staging/production CI/CD pipeline",
      ],
      enterprise: [
        "High-concurrency WebSockets, webhooks & public API keys",
        "Strict tenant isolation, rate limiting & monitoring",
        "Architecture documentation + handover sprint",
      ],
    },
  },
  {
    id: "ai_agent",
    label: "AI Automation, RAG Chatbot & Voice AI",
    tagline: "Custom AI support bot, document Q&A, WhatsApp automation, or calling agent",
    timelineWeeks: { starter: "2–3 weeks", growth: "4–6 weeks", enterprise: "7–11 weeks" },
    inrRange: {
      starter: [35000, 65000],
      growth: [80000, 150000],
      enterprise: [175000, 320000],
    },
    usdRange: {
      starter: [600, 1100],
      growth: [1300, 2500],
      enterprise: [3000, 5500],
    },
    deliverables: {
      starter: [
        "RAG Q&A bot on your PDFs/website with citation links",
        "WhatsApp Business API workflow or web chat widget",
        "Lead capture straight into your CRM or Google Sheet",
      ],
      growth: [
        "Autonomous AI Voice or WhatsApp qualification agent",
        "Tamil, Tanglish, Hindi & English STT/TTS pipeline",
        "Real-time call/chat transcripts & CRM webhook sync",
      ],
      enterprise: [
        "Custom telephony (Twilio Media Streams) + <800ms Voice AI",
        "Vector database (Qdrant) + per-second usage billing ledger",
        "Private VPC deployment + guardrails & human handoff",
      ],
    },
  },
];

const SCALE_LABELS: { id: ScaleId; name: string; sub: string }[] = [
  { id: "starter", name: "Starter / MVP", sub: "Core launch features" },
  { id: "growth", name: "Growth / Business", sub: "Multi-role + integrations" },
  { id: "enterprise", name: "Custom / Scale", sub: "Full ecosystem & SLA" },
];

function formatMoney(currency: Currency, range: [number, number]): string {
  if (currency === "INR") {
    return `₹${range[0].toLocaleString("en-IN")} – ₹${range[1].toLocaleString("en-IN")}`;
  }
  return `$${range[0].toLocaleString("en-US")} – $${range[1].toLocaleString("en-US")}`;
}

export default function CostEstimator() {
  const [projectType, setProjectType] = useState<ProjectTypeId>("flutter");
  const [scale, setScale] = useState<ScaleId>("growth");
  const [currency, setCurrency] = useState<Currency>("INR");

  const active = PROJECT_OPTIONS.find((item) => item.id === projectType) ?? PROJECT_OPTIONS[0];
  const priceText =
    currency === "INR"
      ? formatMoney("INR", active.inrRange[scale])
      : formatMoney("USD", active.usdRange[scale]);
  const timelineText = active.timelineWeeks[scale];
  const items = active.deliverables[scale];

  const waMessage = encodeURIComponent(
    `Hi Sathish, I checked your pricing estimator for "${active.label}" (${scale.toUpperCase()}, est. ${priceText}, timeline ${timelineText}). Can we discuss exact scope?`
  );

  return (
    <div
      style={{
        background: "rgba(255, 255, 255, 0.03)",
        border: "1px solid rgba(163, 230, 53, 0.25)",
        borderRadius: "14px",
        padding: "1.5rem",
        marginBottom: "2.5rem",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
          marginBottom: "1.25rem",
        }}
      >
        <div>
          <h2 style={{ fontSize: "1.35rem", fontWeight: 700, color: "#fff", margin: 0 }}>
            Interactive Project Cost &amp; Timeline Estimator
          </h2>
          <p style={{ color: "#a1a1aa", fontSize: "0.9rem", margin: "0.25rem 0 0" }}>
            Select what you want to build to see transparent starting budgets and delivery timelines.
          </p>
        </div>

        <div
          role="group"
          aria-label="Currency selector"
          style={{
            display: "inline-flex",
            background: "rgba(255,255,255,0.06)",
            borderRadius: "8px",
            padding: "0.2rem",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          {(["INR", "USD"] as Currency[]).map((cur) => {
            const isSelected = currency === cur;
            return (
              <button
                key={cur}
                type="button"
                onClick={() => setCurrency(cur)}
                aria-pressed={isSelected}
                style={{
                  background: isSelected ? "#a3e635" : "transparent",
                  color: isSelected ? "#000" : "#e4e4e7",
                  border: "none",
                  borderRadius: "6px",
                  padding: "0.4rem 0.85rem",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  cursor: "pointer",
                }}
              >
                {cur === "INR" ? "₹ INR (India)" : "$ USD (Global)"}
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 1: Project Type */}
      <div style={{ marginBottom: "1.25rem" }}>
        <div style={{ color: "#d4d4d8", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.6rem" }}>
          1. Choose what you need built:
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "0.65rem",
          }}
        >
          {PROJECT_OPTIONS.map((option) => {
            const selected = option.id === projectType;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setProjectType(option.id)}
                aria-pressed={selected}
                style={{
                  textAlign: "left",
                  padding: "0.85rem 1rem",
                  borderRadius: "10px",
                  border: selected
                    ? "1.5px solid #a3e635"
                    : "1px solid rgba(255, 255, 255, 0.12)",
                  background: selected ? "rgba(163, 230, 53, 0.1)" : "rgba(0, 0, 0, 0.35)",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontWeight: 700, fontSize: "0.95rem", color: selected ? "#a3e635" : "#fff" }}>
                  {option.label}
                </div>
                <div style={{ fontSize: "0.8rem", color: "#a1a1aa", marginTop: "0.25rem", lineHeight: 1.4 }}>
                  {option.tagline}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 2: Complexity / Stage */}
      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{ color: "#d4d4d8", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.6rem" }}>
          2. Choose feature scope:
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
            gap: "0.65rem",
          }}
        >
          {SCALE_LABELS.map((item) => {
            const selected = item.id === scale;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setScale(item.id)}
                aria-pressed={selected}
                style={{
                  textAlign: "left",
                  padding: "0.75rem 1rem",
                  borderRadius: "10px",
                  border: selected
                    ? "1.5px solid #a3e635"
                    : "1px solid rgba(255, 255, 255, 0.12)",
                  background: selected ? "rgba(163, 230, 53, 0.1)" : "rgba(0, 0, 0, 0.35)",
                  cursor: "pointer",
                }}
              >
                <div style={{ fontWeight: 700, fontSize: "0.92rem", color: selected ? "#a3e635" : "#fff" }}>
                  {item.name}
                </div>
                <div style={{ fontSize: "0.8rem", color: "#a1a1aa", marginTop: "0.15rem" }}>
                  {item.sub}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Output Card */}
      <div
        style={{
          background: "rgba(0, 0, 0, 0.55)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: "12px",
          padding: "1.25rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1.25rem",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.06em", color: "#a1a1aa" }}>
            Estimated Investment ({active.label})
          </div>
          <div style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 800, color: "#a3e635", margin: "0.25rem 0" }}>
            {priceText}
          </div>
          <div style={{ fontSize: "0.92rem", color: "#e4e4e7" }}>
            Typical Delivery: <strong>{timelineText}</strong> &bull; Milestone-based payment
          </div>
          <ul style={{ margin: "0.85rem 0 0", paddingLeft: "1.15rem", color: "#d4d4d8", fontSize: "0.88rem", lineHeight: 1.6 }}>
            {items.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          <a
            href={`https://wa.me/917868031207?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#15803d",
              color: "#ffffff",
              fontWeight: 700,
              fontSize: "0.95rem",
              padding: "0.85rem 1.25rem",
              borderRadius: "8px",
              textAlign: "center",
              textDecoration: "none",
            }}
          >
            Get Exact Quote on WhatsApp &rarr;
          </a>
          <Link
            href="/contact"
            style={{
              background: "#a3e635",
              color: "#000000",
              fontWeight: 700,
              fontSize: "0.95rem",
              padding: "0.85rem 1.25rem",
              borderRadius: "8px",
              textAlign: "center",
              textDecoration: "none",
            }}
          >
            Send Project Requirements &rarr;
          </Link>
          <div style={{ fontSize: "0.78rem", color: "#a1a1aa", textAlign: "center" }}>
            100% source code on your GitHub &bull; Fixed scope written before start
          </div>
        </div>
      </div>
    </div>
  );
}
