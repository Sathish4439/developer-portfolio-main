import type { Metadata } from "next";
import Link from "next/link";
import styles from "../flutter-state-management-bloc-provider/page.module.css";

export const metadata: Metadata = {
  title: "Real-Time GPS Delivery Tracking with Node.js & Socket.io",
  description:
    "Engineering low-latency rider GPS tracking with Node.js, Socket.io rooms, Redis pub/sub, and Flutter location streams without battery drain.",
  alternates: {
    canonical: "https://www.sathishdev.in/blogs/realtime-delivery-tracking-nodejs-socketio",
  },
  openGraph: {
    title: "Real-Time GPS Delivery Tracking with Node.js & Socket.io",
    description:
      "Engineering low-latency rider GPS tracking with Node.js, Socket.io rooms, Redis pub/sub, and Flutter location streams without battery drain.",
    url: "https://www.sathishdev.in/blogs/realtime-delivery-tracking-nodejs-socketio",
  },
};

export default function RealtimeDeliveryTrackingBlog() {
  return (
    <main className={`${styles.wrapper} fadeIn`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "Real-Time Fleet & Delivery GPS Tracking with Node.js, Socket.io & Redis",
            "description":
              "Production patterns for order-scoped Socket.io rooms, Redis pub/sub fan-out, and battery-friendly Flutter rider GPS updates.",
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
            "datePublished": "2026-12-08",
            "url": "https://www.sathishdev.in/blogs/realtime-delivery-tracking-nodejs-socketio",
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

        <div className={styles.badge}>NODE.JS &amp; REAL-TIME ARCHITECTURE</div>
        <h1 className={styles.title}>
          REAL-TIME GPS DELIVERY TRACKING WITH NODE.JS, SOCKET.IO &amp; REDIS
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
            Do not write every rider GPS ping to PostgreSQL. Stream coordinates through order-scoped{" "}
            <strong>Socket.io rooms</strong> backed by <strong>Redis pub/sub</strong> for live map updates, and only persist throttled checkpoints or state transitions to SQL.
          </div>

          <p>
            In live delivery ecosystems, hundreds of riders emit coordinates every few seconds while customers and dispatchers watch moving markers. Naive REST polling or writing every ping to relational storage creates unnecessary database CPU load and battery drain.
          </p>

          <h2>1. Order-Scoped Socket.io Rooms</h2>
          <p>
            Authenticate sockets with JWT middleware during the handshake, then join customers and assigned riders into <code>order:&lt;orderId&gt;</code> rooms so location updates only fan out to authorized listeners.
          </p>
          <pre>{`socket.on("rider:location", ({ orderId, lat, lng, heading }) => {
  io.to(\`order:\${orderId}\`).emit("order:riderMoved", {
    lat,
    lng,
    heading,
    ts: Date.now(),
  });
});`}</pre>

          <h2>2. Horizontal Scaling with Redis Adapter</h2>
          <p>
            When running multiple Node.js worker processes behind Nginx or Docker, attach <code>@socket.io/redis-adapter</code> so a rider connected to Node instance A seamlessly broadcasts to a customer connected to Node instance B.
          </p>

          <h2>3. Distance-Filtered Flutter GPS Streams</h2>
          <p>
            On the rider Flutter app, use a distance filter (for example 15–25 meters) instead of firing fixed 1-second timers when a rider is waiting at a traffic signal or restaurant counter.
          </p>

          <h2>Related Architecture &amp; Hiring</h2>
          <p>
            See this stack in production in the{" "}
            <Link href="/work/judah-food-delivery" style={{ color: "#a3e635", textDecoration: "underline" }}>
              Judah Food Delivery Case Study
            </Link>{" "}
            and{" "}
            <Link href="/blogs/how-i-built-a-food-delivery-app" style={{ color: "#a3e635", textDecoration: "underline" }}>
              How I Built a 3-App Food Delivery Ecosystem
            </Link>
            . Looking for a{" "}
            <Link href="/nodejs-developer" style={{ color: "#a3e635", textDecoration: "underline" }}>
              Node.js application developer in India
            </Link>
            ?{" "}
            <Link href="/contact" style={{ color: "#a3e635", textDecoration: "underline" }}>
              Get in touch
            </Link>.
          </p>
        </article>
      </div>
    </main>
  );
}
