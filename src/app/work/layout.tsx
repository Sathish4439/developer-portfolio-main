import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software Portfolio & Case Studies | Sathish G",
  description:
    "Production case studies by Sathish G: MyShop grocery POS, Judah food delivery, Premium Parts ERP, VoiceVertick AI, and FlatSMS. See live apps & metrics.",
  alternates: {
    canonical: "https://www.sathishdev.in/work",
  },
  openGraph: {
    title: "Software Portfolio & Case Studies | Sathish G",
    description:
      "Production case studies by Sathish G: MyShop grocery POS, Judah food delivery, Premium Parts ERP, VoiceVertick AI, and FlatSMS. See live apps & metrics.",
    url: "https://www.sathishdev.in/work",
    siteName: "Sathish G",
    type: "website",
    images: [
      {
        url: "https://www.sathishdev.in/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Sathish G — Software Portfolio & Production Case Studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Software Portfolio & Case Studies | Sathish G",
    description:
      "Production case studies by Sathish G: MyShop grocery POS, Judah food delivery, Premium Parts ERP, VoiceVertick AI, and FlatSMS.",
    images: ["https://www.sathishdev.in/og-banner.jpg"],
  },
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
