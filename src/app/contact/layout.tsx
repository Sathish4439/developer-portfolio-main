import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Sathish G — Hire Flutter & Next.js Developer",
  description:
    "Book a direct scoping call with Sathish G for Flutter apps, Next.js sites, or custom ERPs. 24-hour reply via contact form, email, or WhatsApp.",
  alternates: {
    canonical: "https://www.sathishdev.in/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
