import type { Metadata } from "next";
import Link from "next/link";
import styles from "../services/saas-development/page.module.css";

export const metadata: Metadata = {
  title: "Terms of Service | Sathish G — Software & App Developer",
  description:
    "Terms of Service for custom software, Flutter mobile app, website, and ERP development engagements with Sathish G across India and remote clients.",
  alternates: {
    canonical: "https://www.sathishdev.in/terms",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsOfServicePage() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <div className={styles.container}>
        <div className={styles.backLinkWrap}>
          <Link href="/" className={styles.backLink}>
            <span className={styles.backIcon}>&larr;</span>
            <span className={styles.backText}>Back to Home</span>
          </Link>
        </div>

        <section className={styles.hero}>
          <span className={styles.badge}>ENGAGEMENT TERMS</span>
          <h1 className={styles.title}>Terms of Service</h1>
          <p className={styles.lead}>
            Last updated: December 2026 &bull; Applies to consultations, software proposals, and portfolio access on sathishdev.in.
          </p>
        </section>

        <section className={styles.section}>
          <div className={styles.faqItem}>
            <h2 className={styles.cardTitle}>1. Project Scope &amp; Estimates</h2>
            <p className={styles.faqA}>
              Ranges displayed on the{" "}
              <Link href="/pricing" style={{ color: "#a3e635", textDecoration: "underline" }}>
                pricing &amp; cost estimator page
              </Link>{" "}
              are indicative starting budgets. Final pricing, milestone schedule, and feature acceptance criteria are confirmed in a written Statement of Work (SOW) before development begins.
            </p>
          </div>

          <div className={styles.faqItem}>
            <h2 className={styles.cardTitle}>2. Source Code &amp; Intellectual Property</h2>
            <p className={styles.faqA}>
              Unless explicitly stated otherwise for reusable third-party libraries or open-source dependencies, custom application source code, database schemas, and cloud configuration written for a client project transfer 100% to the client upon completion of agreed milestone payments.
            </p>
          </div>

          <div className={styles.faqItem}>
            <h2 className={styles.cardTitle}>3. Third-Party Infrastructure &amp; Accounts</h2>
            <p className={styles.faqA}>
              Cloud servers (AWS, Vercel, Google Cloud), domains, Play Store/App Store developer accounts, SMS/WhatsApp API credits, and LLM API usage are registered in the client&apos;s own name and billed directly by those respective providers.
            </p>
          </div>

          <div className={styles.faqItem}>
            <h2 className={styles.cardTitle}>4. Questions &amp; Governing Contact</h2>
            <p className={styles.faqA}>
              For engagement clarifications or NDA requests prior to sharing business requirements, contact{" "}
              <a href="mailto:sathishg.dev@gmail.com" style={{ color: "#a3e635" }}>
                sathishg.dev@gmail.com
              </a>{" "}
              or review our{" "}
              <Link href="/privacy-policy" style={{ color: "#a3e635", textDecoration: "underline" }}>
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
