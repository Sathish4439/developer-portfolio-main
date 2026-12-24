"use client";

import Link from "next/link";
import styles from "./MobileStickyBar.module.css";

const WHATSAPP_URL =
  "https://wa.me/917868031207?text=Hi%20Sathish,%20I%20need%20a%20software%20or%20app%20estimate.%20Here%20is%20what%20we%20want%20to%20automate:";

export default function MobileStickyBar() {
  return (
    <>
      {/* Desktop Floating WhatsApp Button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.desktopWhatsApp}
        aria-label="Get a free project scope on WhatsApp"
      >
        <span className={styles.waIcon}>💬</span>
        <span className={styles.waText}>Free Quote on WhatsApp</span>
      </a>

      {/* Mobile Sticky Bar */}
      <div className={styles.bar}>
        <a href="tel:+917868031207" className={styles.callBtn} aria-label="Call Sathish G">
          <span>📞</span> Call
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.waBtn}
          aria-label="Get a free quote on WhatsApp"
        >
          <span>💬</span> WhatsApp
        </a>
        <Link href="/contact" className={styles.hireBtn} aria-label="Get a Free Project Quote">
          Free Quote &rarr;
        </Link>
      </div>
    </>
  );
}

