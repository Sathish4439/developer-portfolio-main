import type { Metadata } from "next";
import Link from "next/link";
import styles from "../flutter-vs-react-native/page.module.css";
import AnimeReveal from "../../../components/AnimeReveal";

export const metadata: Metadata = {
  title: "How I Built a Food Delivery App (Flutter + Socket.io)",
  description:
    "Architecture breakdown of a live 3-app food delivery ecosystem: Flutter state machines, Socket.io GPS tracking, and Node.js order queues.",
  alternates: {
    canonical: "https://www.sathishdev.in/blogs/how-i-built-a-food-delivery-app",
  },
  openGraph: {
    title: "How I Built a Food Delivery App (Flutter + Socket.io)",
    description:
      "Architecture breakdown of a live 3-app food delivery ecosystem: Flutter state machines, Socket.io GPS tracking, and Node.js order queues.",
    url: "https://www.sathishdev.in/blogs/how-i-built-a-food-delivery-app",
  },
};

export default function FoodDeliveryAppBlog() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "How I Built a 3-App Food Delivery Ecosystem with Flutter & Socket.io",
            "description": "Architectural breakdown of engineering Judah Food Delivery ecosystem.",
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
            "url": "https://www.sathishdev.in/blogs/how-i-built-a-food-delivery-app"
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
          <h1 className={styles.title}>HOW I BUILT A 3-APP FOOD DELIVERY ECOSYSTEM WITH FLUTTER &amp; SOCKET.IO</h1>
        </AnimeReveal>

        <div className={styles.meta}>
          <span>Published August 2026</span>
          <span>&bull;</span>
          <span>9 min read</span>
          <span>&bull;</span>
          <span>By Sathish G</span>
        </div>

        <article className={styles.articleBody}>
          <div style={{ background: "rgba(163, 230, 53, 0.06)", border: "1px solid rgba(163, 230, 53, 0.25)", borderRadius: "10px", padding: "1rem 1.25rem", marginBottom: "1.5rem" }}>
            <strong style={{ color: "#a3e635" }}>Quick Answer:</strong>{" "}
            A production food delivery platform needs three synchronized Flutter clients (Customer, Restaurant Partner, and Rider), a{" "}
            <Link href="/nodejs-developer" style={{ color: "#a3e635", textDecoration: "underline" }}>Node.js &amp; Socket.io real-time backend</Link>, and order-scoped rooms with ACK retries—detailed in the{" "}
            <Link href="/work/judah-food-delivery" style={{ color: "#a3e635", textDecoration: "underline" }}>Judah Food Delivery Case Study</Link>.
          </div>

          <p>
            Building a food delivery app is far more complex than standard e-commerce because it requires continuous multi-party real-time coordination. In this post, I detail the architecture behind the <strong>Judah Food Delivery platform</strong>.
          </p>

          <h2>1. 3-App Food Delivery Ecosystem Breakdown</h2>
          <p>
            The system comprises 3 distinct mobile apps working simultaneously:
          </p>
          <div style={{ overflowX: "auto", margin: "1rem 0 1.5rem" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.92rem" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.2)", textAlign: "left" }}>
                  <th style={{ padding: "0.65rem" }}>App / Role</th>
                  <th style={{ padding: "0.65rem" }}>Core Workflow</th>
                  <th style={{ padding: "0.65rem" }}>Real-Time Mechanism</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <td style={{ padding: "0.65rem" }}>Customer App</td>
                  <td style={{ padding: "0.65rem" }}>Menu search, cart, Razorpay checkout, live map</td>
                  <td style={{ padding: "0.65rem" }}>Subscribes to <code>order_id</code> Socket.io room</td>
                </tr>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                  <td style={{ padding: "0.65rem" }}>Restaurant Partner App</td>
                  <td style={{ padding: "0.65rem" }}>KOT accept/reject, prep timer, audio alerts</td>
                  <td style={{ padding: "0.65rem" }}>FCM high-priority push + Socket ACK</td>
                </tr>
                <tr>
                  <td style={{ padding: "0.65rem" }}>Rider Delivery App</td>
                  <td style={{ padding: "0.65rem" }}>Dispatch acceptance, turn-by-turn navigation</td>
                  <td style={{ padding: "0.65rem" }}>10m distance-filtered GPS stream</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul>
            <li><strong>Customer App:</strong> Menu browsing, cart, Razorpay payment processing, and live rider map tracking.</li>
            <li><strong>Restaurant Partner App:</strong> Kitchen order accept/reject workflow and live sound alerts.</li>
            <li><strong>Rider App:</strong> Dispatch acceptance, background GPS streaming, and turn-by-turn navigation.</li>
          </ul>

          <h2>2. Real-Time Tracking via Socket.io</h2>
          <p>
            To achieve live map marker movements on the consumer screen without exhausting battery life or server memory, riders stream location updates over low-latency WebSocket channels managed by Socket.io. When a rider moves 10 meters, coordinates transmit to Node.js and broadcast directly to the customer listening to that specific <code>order_id</code> channel (see our deep dive on{" "}
            <Link href="/blogs/realtime-delivery-tracking-nodejs-socketio" style={{ color: "#a3e635", textDecoration: "underline" }}>Node.js &amp; Socket.io GPS tracking</Link>).
          </p>

          <h2>3. Handling Edge Cases &amp; Reconnections</h2>
          <p>
            Mobile networks fluctuate constantly during deliveries. We implemented exponential backoff reconnection strategies in Flutter and server-side message acknowledgment (ACK) callbacks to prevent lost order status changes.
          </p>

          <h2>Frequently Asked Questions</h2>
          <h3>Why use Socket.io instead of REST polling for food delivery tracking?</h3>
          <p>
            REST polling every 3 seconds drains rider battery and creates redundant database queries. Socket.io rooms push GPS coordinates only when a rider moves and only to active order watchers.
          </p>
          <h3>How long does it take to build a 3-app food delivery MVP?</h3>
          <p>
            Using a shared{" "}
            <Link href="/services/flutter-development" style={{ color: "#a3e635", textDecoration: "underline" }}>Flutter codebase architecture</Link>{" "}
            and modular Node.js APIs, a 3-app MVP typically ships in 6 to 10 weeks.
          </p>
          <h3>How much does a food delivery app cost in India?</h3>
          <p>
            A starter single-restaurant ordering app starts around ₹45,000–₹75,000, while a full 3-app food delivery ecosystem (Customer + Restaurant + Rider GPS tracking + Razorpay) typically ranges from ₹1,85,000–₹3,50,000. See full package ranges on{" "}
            <Link href="/pricing" style={{ color: "#a3e635", textDecoration: "underline" }}>India app development pricing</Link>{" "}
            or explore our{" "}
            <Link href="/grocery-billing-software-india" style={{ color: "#a3e635", textDecoration: "underline" }}>retail &amp; grocery POS billing software</Link>.
          </p>
        </article>

        <div style={{ background: "rgba(163, 230, 53, 0.06)", border: "1px solid rgba(163, 230, 53, 0.3)", borderRadius: "12px", padding: "1.25rem", margin: "2rem 0 1.5rem" }}>
          <strong style={{ color: "#a3e635", fontSize: "1.05rem" }}>Looking for a Food Delivery App Developer in India?</strong>
          <p style={{ color: "#d4d4d8", fontSize: "0.95rem", lineHeight: "1.6", marginTop: "0.5rem" }}>
            Explore the full{" "}
            <Link href="/work/judah-food-delivery" style={{ color: "#a3e635", textDecoration: "underline" }}>Judah Food Delivery Case Study</Link>,{" "}
            <Link href="/pricing" style={{ color: "#a3e635", textDecoration: "underline" }}>Check Food Delivery App Cost (India)</Link>,{" "}
            <Link href="/freelance-flutter-developer" style={{ color: "#a3e635", textDecoration: "underline" }}>Hire a Freelance Flutter Developer</Link>, or{" "}
            <Link href="/contact" style={{ color: "#a3e635", textDecoration: "underline" }}>Discuss Your Project</Link>.
          </p>
        </div>

        <div className={styles.tags}>
          <span className={styles.tagPill}>#flutter</span>
          <span className={styles.tagPill}>#socketio</span>
          <span className={styles.tagPill}>#nodejs</span>
          <span className={styles.tagPill}>#case-study</span>
        </div>
      </div>
    </main>
  );
}
