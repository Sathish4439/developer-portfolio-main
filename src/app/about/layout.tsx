import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sathish G — ~3 Yrs Experience, 15+ Flutter & Next.js Apps",
  description:
    "Meet Sathish G, a Coimbatore & Karur engineer with ~3 years experience shipping 15+ Flutter, Next.js, and Node.js apps for startups and textile ERPs.",
  alternates: {
    canonical: "https://www.sathishdev.in/about",
  },
  openGraph: {
    title: "Sathish G — ~3 Yrs Experience, 15+ Flutter & Next.js Apps",
    description:
      "Meet Sathish G, a Coimbatore & Karur engineer with ~3 years experience shipping 15+ Flutter, Next.js, and Node.js apps for startups and textile ERPs.",
    url: "https://www.sathishdev.in/about",
    siteName: "Sathish G",
    type: "profile",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
