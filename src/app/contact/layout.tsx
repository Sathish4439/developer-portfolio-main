import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hire Flutter & Full-Stack Developer | Contact Sathish G",
  description:
    "Discuss your Flutter app, MVP, or custom ERP project directly with Sathish G. Fast response via form, email, or WhatsApp.",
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
