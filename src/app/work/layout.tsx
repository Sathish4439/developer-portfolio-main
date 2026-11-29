import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software Portfolio & Case Studies | Sathish G",
  description:
    "Production case studies by Sathish G: MyShop grocery POS, Judah food delivery, Premium Parts ERP, VoiceVertick AI, and FlatSMS. See live apps & metrics.",
  alternates: {
    canonical: "https://www.sathishdev.in/work",
  },
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
