import type { Metadata } from "next";
import Link from "next/link";
import styles from "../services/saas-development/page.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy | Sathish G — Software & App Developer",
  description:
    "Privacy Policy for sathishdev.in covering inquiry contact forms, WhatsApp/email communication, analytics, and data protection.",
  alternates: {
    canonical: "https://www.sathishdev.in/privacy-policy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPolicyPage() {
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
          <span className={styles.badge}>LEGAL &amp; DATA PROTECTION</span>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.lead}>
            Last updated: December 2026 &bull; Operated by Sathish G (Coimbatore &amp; Karur, Tamil Nadu, India).
          </p>
        </section>

        <section className={styles.section}>
          <div className={styles.faqItem}>
            <h2 className={styles.cardTitle}>1. Information You Provide</h2>
            <p className={styles.faqA}>
              When you submit a project inquiry on{" "}
              <Link href="/contact" style={{ color: "#a3e635", textDecoration: "underline" }}>
                the contact page
              </Link>
              , send an email to <strong>sathishg.dev@gmail.com</strong>, or message via WhatsApp, we collect only the name, email address, phone number, and project requirements you voluntarily share to respond and prepare a technical proposal.
            </p>
          </div>

          <div className={styles.faqItem}>
            <h2 className={styles.cardTitle}>2. How Information Is Used</h2>
            <p className={styles.faqA}>
              Inquiry details are used solely for project estimation, consultation scheduling, and service delivery. Your personal contact data is never sold, rented, or shared with third-party lead brokers or marketing lists.
            </p>
          </div>

          <div className={styles.faqItem}>
            <h2 className={styles.cardTitle}>3. Analytics &amp; Server Logs</h2>
            <p className={styles.faqA}>
              This website uses Google Analytics 4 (GA4), Vercel Web Analytics, and Speed Insights to measure aggregate usage and performance metrics (page views, Core Web Vitals, referrer paths, and anonymized interaction events such as contact clicks) without selling personal browsing profiles.
            </p>
          </div>

          <div className={styles.faqItem}>
            <h2 className={styles.cardTitle}>4. Data Deletion &amp; Contact</h2>
            <p className={styles.faqA}>
              You may request access to, correction of, or deletion of any project inquiry records at any time by emailing{" "}
              <a href="mailto:sathishg.dev@gmail.com" style={{ color: "#a3e635" }}>
                sathishg.dev@gmail.com
              </a>{" "}
              or reviewing our{" "}
              <Link href="/terms" style={{ color: "#a3e635", textDecoration: "underline" }}>
                Terms of Service
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
