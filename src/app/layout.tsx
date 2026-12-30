import type { Metadata, Viewport } from "next";
import { Nunito, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-nunito",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

// ─── METADATA ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  metadataBase: new URL("https://iits.education"),

  title: {
    default: "Innovior Kids' Tech Academy",
    template: "%s | Innovior Kids' Tech Academy",
  },

  description:
    "Innovior Institute of Technology Studies offers hands-on robotics, IoT, and coding programs for children aged 5–17 in Kundasale, Kandy, Sri Lanka. Build real robots. Write real code.",

  keywords: [
    "kids coding Sri Lanka",
    "robotics for kids Kandy",
    "IoT programs children",
    "kids tech academy Sri Lanka",
    "STEM education Kandy",
    "coding classes kids",
    "Innovior Institute",
    "robotics Kundasale",
    "children programming classes",
    "Spark Juniors",
    "Spark Bots",
    "Spark Masters",
    "IT Certificate courses Sri Lanka",
    "kids Arduino",
    "kids Python",
    "STEM Kandy Sri Lanka",
  ],

  authors: [{ name: "Innovior Institute of Technology Studies", url: "https://iits.education" }],
  creator: "Innovior Institute of Technology Studies",
  publisher: "Innovior Institute of Technology Studies",

  // ── Canonical & Alternates ──────────────────────────────────────────────────
  alternates: {
    canonical: "https://iits.education",
  },

  // ── Open Graph ──────────────────────────────────────────────────────────────
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://iits.education",
    siteName: "Innovior Kids' Tech Academy | Robotics, IoT & Coding for Kids in Sri Lanka",
    title: "Innovior Kids' Tech Academy",
    description:
      "Hands-on robotics, IoT, and coding programs for children aged 5–17. Based in Kundasale, Kandy, Sri Lanka. Book a free trial class today!",
    images: [
      {
        url: "https://iits.education/iits_cover.jpg",
        width: 1200,
        height: 630,
        alt: "Innovior Kids' Tech Academy — Robotics, IoT & Coding for Kids in Sri Lanka",
      },
    ],
  },

  // ── Twitter / X ─────────────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    site: "@InnoviorLK",
    creator: "@InnoviorLK",
    title: "Innovior Kids' Tech Academy | Robotics, IoT & Coding for Kids",
    description:
      "Hands-on robotics, IoT, and coding programs for children aged 5–17 in Sri Lanka. Book a free trial class today!",
    images: ["https://iits.education/iits_cover.jpg"],
  },

  // ── Robots ──────────────────────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Icons ───────────────────────────────────────────────────────────────────
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },

  // ── Category ────────────────────────────────────────────────────────────────
  category: "education",
};

// ─── VIEWPORT ─────────────────────────────────────────────────────────────────

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// ─── STRUCTURED DATA (JSON-LD) ────────────────────────────────────────────────

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://iits.education/#organization",
      name: "Innovior Institute of Technology Studies",
      alternateName: "Innovior Kids' Tech Academy",
      url: "https://iits.education",
      logo: {
        "@type": "ImageObject",
        url: "https://iits.education/logo.png",
        width: 512,
        height: 512,
      },
      image: "https://iits.education/iits_cover.jpg",
      description:
        "Hands-on robotics, IoT, and coding programs for children and teens in Kundasale, Kandy, Sri Lanka.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "67/7/8, Nattaranpotha",
        addressLocality: "Kundasale",
        addressRegion: "Kandy",
        addressCountry: "LK",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 7.3086,
        longitude: 80.6742,
      },
      telephone: "+94778778828",
      email: "info@innovior.lk",
      openingHours: "Mo-Su 08:30-16:30",
      sameAs: [
        "https://www.facebook.com/innovior",
        "https://www.instagram.com/innovior",
        "https://www.linkedin.com/company/innovior",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Tech Programs for Kids & Teens",
        itemListElement: [
          {
            "@type": "Course",
            name: "Spark Juniors",
            description: "Beginner coding and electronics for children aged 4–8.",
            provider: { "@id": "https://iits.education/#organization" },
            audience: { "@type": "EducationalAudience", educationalRole: "student" },
          },
          {
            "@type": "Course",
            name: "Spark Bots",
            description: "Intermediate robotics and Microcontrollers for children aged 9–13.",
            provider: { "@id": "https://iits.education/#organization" },
            audience: { "@type": "EducationalAudience", educationalRole: "student" },
          },
          {
            "@type": "Course",
            name: "Spark Masters",
            description: "Advanced IoT and Mechanical Design for teens aged 14–17.",
            provider: { "@id": "https://iits.education/#organization" },
            audience: { "@type": "EducationalAudience", educationalRole: "student" },
          },
          {
            "@type": "Course",
            name: "IT Certificate in IoT & Robotics",
            description: "Professional 3-month foundation course in hardware and connectivity.",
            provider: { "@id": "https://iits.education/#organization" },
            audience: { "@type": "EducationalAudience", educationalRole: "student" },
          }
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://iits.education/#website",
      url: "https://iits.education",
      name: "Innovior Kids' Tech Academy",
      publisher: { "@id": "https://iits.education/#organization" },
      potentialAction: {
        "@type": "SearchAction",
        target: "https://iits.education/?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

// ─── ROOT LAYOUT ──────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* ── Structured Data ─────────────────────────────────────────── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* ── DNS Prefetch ─────────────────────────────────────────────── */}
        <link rel="dns-prefetch" href="https://maps.googleapis.com" />
        <link rel="dns-prefetch" href="https://maps.gstatic.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />

        {/* ── Preconnect ───────────────────────────────────────────────── */}
        <link rel="preconnect" href="https://maps.googleapis.com" />
        <link rel="preconnect" href="https://maps.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      {/* THIS IS THE FIX: Passing only the variables so your globals.css can apply 'font-body' correctly */}
      <body className={`${nunito.variable} ${spaceGrotesk.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}