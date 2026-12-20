import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Sathish G — Hire Flutter & Next.js Dev",
  description:
    "Message Sathish G on WhatsApp (+91 78680 31207) or book a scoping call for Flutter, Next.js & ERP projects. Direct reply within 24 hours.",
  alternates: {
    canonical: "https://www.sathishdev.in/contact",
  },
  openGraph: {
    title: "Contact Sathish G — Hire Flutter & Next.js Dev",
    description:
      "Message Sathish G on WhatsApp (+91 78680 31207) or book a scoping call for Flutter, Next.js & ERP projects. Direct reply within 24 hours.",
    url: "https://www.sathishdev.in/contact",
    siteName: "Sathish G",
    type: "website",
    images: [
      {
        url: "https://www.sathishdev.in/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Sathish G — Flutter & Full-Stack Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Sathish G — Hire Flutter & Next.js Dev",
    description:
      "Book a 15-min scoping call or message on WhatsApp for Flutter, Next.js & ERP engineering.",
    images: ["https://www.sathishdev.in/og-banner.jpg"],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
