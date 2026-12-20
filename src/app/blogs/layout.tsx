import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Blog — Flutter, Node.js & ERP | Sathish G",
  description:
    "Practical engineering guides by Sathish G on Flutter performance, state management, Node.js microservices, Docker AWS DevOps, and custom textile ERP.",
  alternates: {
    canonical: "https://www.sathishdev.in/blogs",
  },
  openGraph: {
    title: "Engineering Blog — Flutter, Node.js & ERP | Sathish G",
    description:
      "Practical engineering guides by Sathish G on Flutter performance, state management, Node.js microservices, Docker AWS DevOps, and custom textile ERP.",
    url: "https://www.sathishdev.in/blogs",
    siteName: "Sathish G",
    type: "website",
    images: [
      {
        url: "https://www.sathishdev.in/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Sathish G — Engineering Blog on Flutter, Node.js & ERP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Blog — Flutter, Node.js & ERP | Sathish G",
    description:
      "Practical engineering guides by Sathish G on Flutter, Node.js microservices, AWS DevOps, and custom ERP systems.",
    images: ["https://www.sathishdev.in/og-banner.jpg"],
  },
};

export default function BlogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
