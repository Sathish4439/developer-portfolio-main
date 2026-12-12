import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Sathish G — Hire Flutter & Next.js Developer",
  description:
    "Book a direct scoping call with Sathish G for Flutter apps, Next.js sites, or custom ERPs. 24-hour reply via contact form, email, or WhatsApp.",
  alternates: {
    canonical: "https://www.sathishdev.in/contact",
  },
  openGraph: {
    title: "Contact Sathish G — Hire Flutter & Next.js Developer",
    description:
      "Book a direct scoping call with Sathish G for Flutter apps, Next.js sites, or custom ERPs. 24-hour reply via contact form, email, or WhatsApp.",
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
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
