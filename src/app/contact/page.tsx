"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import styles from "./page.module.css";
import AnimeReveal from "../../components/AnimeReveal";
import { trackConversion } from "../../utils/analytics";

const socialLinks = [
  { name: "GitHub", handle: "@Sathish4439", url: "https://github.com/Sathish4439" },
  { name: "LinkedIn", handle: "Sathish Gobi", url: "https://www.linkedin.com/in/sathishgobi/" },
  { name: "Instagram", handle: "@sathishdev_in", url: "https://www.instagram.com/sathishdev_in/" },
  { name: "MyShop Website", handle: "myshop.sathishdev.in", url: "https://myshop.sathishdev.in" },
  { name: "MyShop Instagram", handle: "@myshop.billing", url: "https://www.instagram.com/myshop.billing/" },
  { name: "Google Play Store", handle: "Sathish G", url: "https://play.google.com/store/apps/dev?id=6517030172709793171&hl=en_IN" },
  { name: "Hashnode", handle: "@sathish4439", url: "https://hashnode.com/@sathish4439" },
  { name: "LeetCode", handle: "aravindsathish0885", url: "https://leetcode.com/u/aravindsathish0885/" },
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    role: "Founder",
    projectType: "Flutter",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const markSubmitted = () => {
    setStatus("success");
    trackConversion("generate_lead", {
      role: formState.role,
      projectType: formState.projectType,
    });
    setFormState({
      name: "",
      email: "",
      role: "Founder",
      projectType: "Flutter",
      subject: "",
      message: "",
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        markSubmitted();
        return;
      }

      // Client-side Web3Forms fallback (when server SMTP env vars are not set)
      const web3ClientRes = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "08b53051-9bf6-4fb4-814d-91b7e4ef4ed7",
          subject: `[Portfolio Inquiry] ${formState.subject || "New Message from " + formState.name}`,
          from_name: formState.name,
          email: formState.email,
          name: formState.name,
          role: formState.role,
          projectType: formState.projectType,
          message: `Role: ${formState.role}\nProject Type: ${formState.projectType}\nMessage:\n${formState.message}`,
        }),
      });
      const web3ClientData = await web3ClientRes.json().catch(() => ({}));
      if (web3ClientRes.ok && web3ClientData.success === true) {
        markSubmitted();
        return;
      }

      // Client-side EmailJS fallback
      const emailJsRes = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: "service_0g4rqak",
          template_id: "template_sgzh5es",
          user_id: "7zCZqx6cwcEbqWaOL",
          template_params: {
            from_name: formState.name,
            from_email: formState.email,
            name: formState.name,
            email: formState.email,
            role: formState.role,
            project_type: formState.projectType,
            subject: formState.subject,
            message: formState.message,
            reply_to: formState.email,
          },
        }),
      });

      if (emailJsRes.ok) {
        markSubmitted();
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Failed to send email. Please email sathishg.dev@gmail.com directly.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network connection error. Please email sathishg.dev@gmail.com directly.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main className={`${styles.wrapper} fadeIn`}>
      {/* ─────────── HERO ─────────── */}
      <section className={styles.heroSection}>
        <div className={`${styles.backLinkWrap} fadeIn stagger-1`}>
          <Link href="/" className={styles.backLink}>
            <span className={styles.backIcon}>&larr;</span>
            <span className={styles.backText}>Back to Home</span>
          </Link>
        </div>

        <div className={styles.titleArea}>
          <div className={`${styles.badge} fadeIn stagger-1`}>GET IN TOUCH</div>
          <AnimeReveal direction="fade" duration={800}>
            <h1 className={styles.title}>Contact Sathish G — Hire Flutter &amp; Full Stack Engineer</h1>
          </AnimeReveal>
          <div className={`${styles.titleLine} slideInLeft stagger-2`} />
        </div>
      </section>

      {/* ─────────── CONTENT SECTION ─────────── */}
      <section className={styles.contentSection}>
        <div className={styles.contactGrid}>
          {/* Direct & Social Details */}
          <AnimeReveal direction="fade" duration={800}>
            <div className={styles.infoCol}>
              {/* Quick Instant WhatsApp Box */}
              <div style={{
                background: "linear-gradient(135deg, rgba(37, 211, 102, 0.15) 0%, rgba(37, 211, 102, 0.05) 100%)",
                border: "1px solid rgba(37, 211, 102, 0.4)",
                borderRadius: "14px",
                padding: "1.25rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ fontSize: "1.25rem" }}>💬</span>
                  <strong style={{ color: "#25D366", fontSize: "1.05rem" }}>Need a Fast Estimate or Scope Review?</strong>
                </div>
                <p style={{ color: "#d4d4d8", fontSize: "0.92rem", lineHeight: "1.5", margin: 0 }}>
                  Skip the email queue and connect directly on WhatsApp. Ideal for discussing timelines, app architecture, or instant project estimates.
                </p>
                <a
                  href="https://wa.me/917868031207?text=Hi%20Sathish,%20I%20would%20like%20to%20discuss%20a%20project"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-tracked="true"
                  onClick={() => trackConversion("whatsapp_click", { location: "contact_banner" })}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    backgroundColor: "#25D366",
                    color: "#000",
                    fontWeight: "700",
                    padding: "0.75rem 1.25rem",
                    borderRadius: "8px",
                    textDecoration: "none",
                    marginTop: "0.25rem"
                  }}
                >
                  <span>Chat on WhatsApp (+91 78680 31207) &rarr;</span>
                </a>
              </div>

              <div className={styles.infoBlock}>
                <h2 className={styles.blockTitle}>Direct Contact</h2>
                <div className={styles.detailsList}>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Email</span>
                    <a
                      href="mailto:sathishg.dev@gmail.com"
                      data-tracked="true"
                      onClick={() => trackConversion("email_click", { location: "contact_details" })}
                      className={styles.detailVal}
                    >
                      sathishg.dev@gmail.com
                    </a>
                  </div>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>WhatsApp</span>
                    <a
                      href="https://wa.me/917868031207?text=Hi%20Sathish,%20I%20would%20like%20to%20discuss%20a%20project"
                      target="_blank"
                      rel="noopener noreferrer"
                      data-tracked="true"
                      onClick={() => trackConversion("whatsapp_click", { location: "contact_details" })}
                      className={styles.detailVal}
                      style={{ color: "#25D366" }}
                    >
                      +91 78680 31207 (Instant Chat)
                    </a>
                  </div>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Phone</span>
                    <a href="tel:+917868031207" className={styles.detailVal}>
                      +91 78680 31207
                    </a>
                  </div>
                  <div className={styles.detailItem}>
                    <span className={styles.detailLabel}>Availability</span>
                    <span className={styles.detailVal}>Remote Worldwide • Hybrid • Base: Tamil Nadu, India</span>
                  </div>
                </div>
              </div>

              {/* Trust & Remote Ready Box */}
              <div className={styles.infoBlock} style={{ background: "rgba(163, 230, 53, 0.03)", border: "1px solid rgba(163, 230, 53, 0.2)", borderRadius: "12px", padding: "1.25rem" }}>
                <p style={{ color: "#a3e635", fontWeight: "700", marginBottom: "0.5rem" }}>⚡ International &amp; Remote Readiness</p>
                <p style={{ color: "#d4d4d8", fontSize: "0.92rem", lineHeight: "1.5", marginBottom: "0.75rem" }}>
                  Active timezone overlap with US (EST), Europe (GMT), and APAC. High-clarity asynchronous communication with daily standups.
                </p>
                <p style={{ color: "#a1a1aa", fontSize: "0.85rem" }}>
                  🔒 Direct engineering collaboration — zero middleman markup. Invoicing &amp; contracts ready.
                </p>
              </div>

              <div className={styles.infoBlock}>
                <h2 className={styles.blockTitle}>Find Me Online</h2>
                <AnimeReveal stagger={80} direction="fade" delay={200}>
                  <div className={styles.socialsGrid}>
                    {socialLinks.map((soc) => (
                      <a
                        key={soc.name}
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.socialCard}
                      >
                        <span className={styles.socialName}>{soc.name}</span>
                        <span className={styles.socialName}>{soc.handle}</span>
                      </a>
                    ))}
                  </div>
                </AnimeReveal>
              </div>
            </div>
          </AnimeReveal>

          {/* Form */}
          <AnimeReveal direction="fade" duration={900}>
            <div className={styles.formCol}>
              <div className={styles.formCard}>
                <h2 className={styles.formTitle}>Send A Message</h2>
                <p style={{ color: "#a1a1aa", fontSize: "0.88rem", marginTop: "-0.5rem", marginBottom: "0.75rem", lineHeight: "1.4" }}>
                  Direct communication with senior engineer Sathish G. Expect a response within 2–4 hours with technical feasibility and timeline estimates.
                </p>
                <div style={{ background: "rgba(163, 230, 53, 0.06)", border: "1px solid rgba(163, 230, 53, 0.25)", borderRadius: "8px", padding: "0.7rem 0.9rem", marginBottom: "1.25rem", fontSize: "0.84rem", color: "#d4d4d8", lineHeight: "1.45" }}>
                  <strong style={{ color: "#a3e635" }}>International Clients (US / UK / EU / UAE / SG):</strong>{" "}
                  USD/EUR/GBP invoicing via Wise, Stripe, or SWIFT wire &bull; Mutual NDA &amp; 100% IP assignment &bull; Daily overlap call slots available.
                </div>
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.inputGroup}>
                    <label htmlFor="name" className={styles.label}>Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      autoComplete="name"
                      required
                      placeholder="Sathish G"
                      value={formState.name}
                      onChange={handleChange}
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="email" className={styles.label}>Your Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      required
                      placeholder="email@example.com"
                      value={formState.email}
                      onChange={handleChange}
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="role" className={styles.label}>I am a:</label>
                    <select
                      id="role"
                      name="role"
                      value={formState.role}
                      onChange={handleChange}
                      className={styles.input}
                      style={{ background: "#000", color: "#fff" }}
                    >
                      <option value="Founder">Founder / Business Owner (Domestic / Global)</option>
                      <option value="Recruiter">Recruiter / Engineering Hiring Manager</option>
                      <option value="Agency">Agency / Studio Partner</option>
                      <option value="Individual">Individual Client</option>
                    </select>
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="projectType" className={styles.label}>Project Type:</label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formState.projectType}
                      onChange={handleChange}
                      className={styles.input}
                      style={{ background: "#000", color: "#fff" }}
                    >
                      <option value="Flutter">Flutter Mobile App (iOS &amp; Android)</option>
                      <option value="ERP_POS">Custom ERP / Billing / POS Software</option>
                      <option value="FullStack">Full Stack Web App / Business Portal</option>
                      <option value="Backend">Node.js Backend / REST API</option>
                      <option value="MVP">MVP Rapid Prototype</option>
                      <option value="Other">Consulting / Other</option>
                    </select>
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="subject" className={styles.label}>Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      required
                      placeholder="Project Inquiry"
                      value={formState.subject}
                      onChange={handleChange}
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="message" className={styles.label}>Message</label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      placeholder="Tell me what you want to build or improve, how you handle it today, and your target timeline..."
                      value={formState.message}
                      onChange={handleChange}
                      className={styles.textarea}
                    />
                  </div>

                  {status === "success" && (
                    <div style={{ color: "#a3e635", background: "rgba(163, 230, 53, 0.1)", border: "1px solid #a3e635", padding: "1rem", borderRadius: "8px", marginBottom: "1rem", fontSize: "0.95rem", lineHeight: "1.5" }}>
                      ✓ <strong>Message sent successfully!</strong> I typically respond within 2–4 hours. For immediate project scoping, you can also reach me directly on WhatsApp (+91 78680 31207).
                    </div>
                  )}

                  {status === "error" && (
                    <div style={{ color: "#fca5a5", background: "rgba(239, 68, 68, 0.1)", border: "1px solid rgba(239, 68, 68, 0.4)", padding: "0.85rem 1rem", borderRadius: "8px", fontSize: "0.9rem", marginBottom: "1rem", lineHeight: "1.5" }}>
                      <div>⚠️ {errorMsg}</div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.6rem" }}>
                        <a
                          href={`https://wa.me/917868031207?text=${encodeURIComponent(`Hi Sathish, my name is ${formState.name || "a visitor"} (${formState.email}). ${formState.subject ? formState.subject + ": " : ""}${formState.message}`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "#a3e635", fontWeight: 700, textDecoration: "underline" }}
                        >
                          Send via WhatsApp instead &rarr;
                        </a>
                        <a
                          href={`mailto:sathishg.dev@gmail.com?subject=${encodeURIComponent(formState.subject || "Project Inquiry")}&body=${encodeURIComponent(`Name: ${formState.name}\nEmail: ${formState.email}\nProject: ${formState.projectType}\n\n${formState.message}`)}`}
                          style={{ color: "#e4e4e7", fontWeight: 600, textDecoration: "underline" }}
                        >
                          Open Email App &rarr;
                        </a>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className={styles.submitBtn}
                  >
                    {status === "idle" && "Send Message"}
                    {status === "sending" && "Sending..."}
                    {status === "success" && "Message Sent!"}
                    {status === "error" && "Try Again"}
                  </button>
                </form>
              </div>
            </div>
          </AnimeReveal>
        </div>
      </section>
    </main>
  );
}
