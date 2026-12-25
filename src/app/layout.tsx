import type { Metadata } from "next";
import { headers } from "next/headers";
import { Inter, League_Gothic, Londrina_Solid, Anton } from "next/font/google";
import "./globals.css";
import Navbar from "src/components/Navbar";
import Footer from "src/components/Footer";
import PageTransition from "src/components/PageTransition";
import SmoothScrollProvider from "src/components/SmoothScrollProvider";
import MobileStickyBar from "src/components/MobileStickyBar";
import DeferredDevicon from "src/components/DeferredDevicon";
import GoogleAnalytics from "src/components/GoogleAnalytics";

const inter = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const leagueGothic = League_Gothic({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const londrinaSolid = Londrina_Solid({ subsets: ["latin"], weight: ["300", "400", "900"], variable: "--font-alt", display: "swap" });
const anton = Anton({ subsets: ["latin"], weight: ["400"], variable: "--font-anton", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sathishdev.in"),
  title: "Sathish G — Mobile App, Web & ERP Developer in India",
  description:
    "Hire Sathish G for Android & iOS apps, Next.js websites, and offline ERP billing software in India. Direct senior engineer with 100% code ownership.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  authors: [{ name: "Sathish G" }],
  alternates: {
    canonical: "https://www.sathishdev.in/",
  },
  openGraph: {
    title: "Sathish G — Mobile App, Web & ERP Developer in India",
    description:
      "Hire Sathish G for Android & iOS apps, Next.js websites, and offline ERP billing software in India. Direct senior engineer with 100% code ownership.",
    url: "https://www.sathishdev.in",
    siteName: "Sathish G",
    type: "website",
    images: [
      {
        url: "https://www.sathishdev.in/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Sathish G — App, Web & Software Developer in India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sathish G — Mobile App, Web & ERP Developer in India",
    description:
      "Android & iOS mobile apps, Next.js websites, custom ERP/POS billing software & Node.js APIs across India.",
    images: ["https://www.sathishdev.in/og-banner.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const requestHeaders = await headers();
  const nonce = requestHeaders.get("x-nonce") ?? undefined;
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  return (
    <html
      lang="en"
      className={`${inter.variable} ${leagueGothic.variable} ${londrinaSolid.variable} ${anton.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "@id": "https://www.sathishdev.in/#website",
                "name": "Sathish G — Flutter & Full Stack Developer Portfolio",
                "url": "https://www.sathishdev.in",
                "datePublished": "2024-01-01",
                "dateModified": "2026-11-30",
                "potentialAction": {
                  "@type": "SearchAction",
                  "target": {
                    "@type": "EntryPoint",
                    "urlTemplate": "https://www.sathishdev.in/work?q={search_term_string}"
                  },
                  "query-input": "required name=search_term_string"
                }
              },
              {
                "@context": "https://schema.org",
                "@type": "ImageObject",
                "@id": "https://www.sathishdev.in/#primaryimage",
                "url": "https://www.sathishdev.in/sathish.webp",
                "width": 500,
                "height": 500
              },
              {
                "@context": "https://schema.org",
                "@type": "WebPage",
                "@id": "https://www.sathishdev.in/#webpage",
                "url": "https://www.sathishdev.in/",
                "name": "Sathish G — Mobile App, Web & ERP Developer in India",
                "datePublished": "2026-12-24",
                "dateModified": "2026-12-25",
                "inLanguage": "en-IN",
                "primaryImageOfPage": { "@id": "https://www.sathishdev.in/#primaryimage" },
                "isPartOf": { "@id": "https://www.sathishdev.in/#website" }
              },
              {
                "@context": "https://schema.org",
                "@type": "Person",
                "@id": "https://www.sathishdev.in/#person",
                "name": "Sathish G",
                "url": "https://www.sathishdev.in",
                "image": "https://www.sathishdev.in/sathish.webp",
                "jobTitle": "Full Stack Engineer & Mobile Systems Architect",
                "worksFor": {
                  "@type": "Organization",
                  "name": "Sathish G — Independent Software Studio",
                  "url": "https://www.sathishdev.in"
                },
                "affiliation": [
                  {
                    "@type": "Organization",
                    "name": "Befhue",
                    "url": "https://www.befhue.com/"
                  },
                  {
                    "@type": "Organization",
                    "name": "Mayiliragu Academy",
                    "url": "https://mayiliragu.co.in/"
                  }
                ],
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Coimbatore",
                  "addressRegion": "Tamil Nadu",
                  "addressCountry": "IN"
                },
                "workLocation": [
                  {
                    "@type": "City",
                    "name": "Coimbatore"
                  },
                  {
                    "@type": "City",
                    "name": "Karur"
                  },
                  {
                    "@type": "City",
                    "name": "Tiruppur"
                  },
                  {
                    "@type": "City",
                    "name": "Erode"
                  },
                  {
                    "@type": "City",
                    "name": "Salem"
                  },
                  {
                    "@type": "City",
                    "name": "Pollachi"
                  }
                ],
                "knowsAbout": [
                  "Flutter Mobile App Development",
                  "Cross-Platform iOS & Android Apps",
                  "React & Next.js Frontend",
                  "Node.js Backend & Microservices",
                  "AWS Deployment & DevOps",
                  "Docker Containerization",
                  "PostgreSQL & Prisma ORM",
                  "Offline-First SQLite Architecture"
                ],
                "sameAs": [
                  "https://github.com/Sathish4439",
                  "https://www.linkedin.com/in/sathishgobi/",
                  "https://www.instagram.com/sathishdev_in/",
                  "https://play.google.com/store/apps/dev?id=6517030172709793171&hl=en_IN",
                  "https://leetcode.com/u/aravindsathish0885/",
                  "https://dev.to/5119__sathishg_d4ba94816",
                  "https://hashnode.com/@sathish4439"
                ]
              },
              {
                "@context": "https://schema.org",
                "@type": "ProfessionalService",
                "@id": "https://www.sathishdev.in/#service",
                "name": "Sathish G — Mobile App & Software Development",
                "image": "https://www.sathishdev.in/sathish.webp",
                "url": "https://www.sathishdev.in",
                "telephone": "+91-7868031207",
                "priceRange": "₹20,000 - ₹3,50,000",
                "openingHours": "Mo-Sa 09:00-21:00",
                "provider": {
                  "@id": "https://www.sathishdev.in/#person"
                },
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Coimbatore",
                  "addressRegion": "Tamil Nadu",
                  "addressCountry": "IN"
                },
                "areaServed": [
                  {
                    "@type": "City",
                    "name": "Coimbatore",
                    "sameAs": "https://en.wikipedia.org/wiki/Coimbatore"
                  },
                  {
                    "@type": "City",
                    "name": "Karur",
                    "sameAs": "https://en.wikipedia.org/wiki/Karur"
                  },
                  {
                    "@type": "City",
                    "name": "Tiruppur",
                    "sameAs": "https://en.wikipedia.org/wiki/Tiruppur"
                  },
                  {
                    "@type": "City",
                    "name": "Erode",
                    "sameAs": "https://en.wikipedia.org/wiki/Erode"
                  },
                  {
                    "@type": "City",
                    "name": "Salem",
                    "sameAs": "https://en.wikipedia.org/wiki/Salem,_Tamil_Nadu"
                  },
                  {
                    "@type": "City",
                    "name": "Pollachi",
                    "sameAs": "https://en.wikipedia.org/wiki/Pollachi"
                  },
                  {
                    "@type": "AdministrativeArea",
                    "name": "Tamil Nadu",
                    "sameAs": "https://en.wikipedia.org/wiki/Tamil_Nadu"
                  },
                  {
                    "@type": "Country",
                    "name": "India",
                    "sameAs": "https://en.wikipedia.org/wiki/India"
                  }
                ],
                "hasOfferCatalog": {
                  "@type": "OfferCatalog",
                  "name": "Software Development Services",
                  "itemListElement": [
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Freelance Flutter Mobile App & MVP Development",
                        "url": "https://www.sathishdev.in/freelance-flutter-developer",
                        "description": "Cross-platform iOS & Android Flutter apps with Node.js/PostgreSQL backends in 4-8 weeks and 100% source code ownership."
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Custom ERP & Offline Retail POS Software",
                        "url": "https://www.sathishdev.in/erp-software-developer-coimbatore",
                        "description": "Custom inventory, billing POS, and textile/manufacturing ERP systems for Coimbatore and Karur businesses with zero recurring per-user fees."
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Business Websites & Export Buyer Portals",
                        "url": "https://www.sathishdev.in/web-developer-karur",
                        "description": "Next.js business websites and custom buyer portals delivered in 2-3 weeks."
                      }
                    }
                  ]
                }
              }
            ])
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <a href="#main-content" className="skipLink">Skip to main content</a>
        <DeferredDevicon />
        <SmoothScrollProvider />
        <Navbar />
        <div id="main-content" tabIndex={-1} style={{ flex: 1 }}>
          <PageTransition>{children}</PageTransition>
        </div>
        <Footer />
        <MobileStickyBar />
        <GoogleAnalytics gaId={gaId} nonce={nonce} />
      </body>
    </html>
  );
}
