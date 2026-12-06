import type { Metadata, Viewport } from "next";
import { Caveat_Brush, Gochi_Hand, JetBrains_Mono, Quicksand } from "next/font/google";
import { siteConfig } from "@/data/portfolio";
import "./scrapbook.css";

const caveat = Caveat_Brush({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: "400",
});

const gochi = Gochi_Hand({
  variable: "--font-gochi",
  subsets: ["latin"],
  weight: "400",
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.title} | Payments & Fraud Systems`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Mohit Kadwe",
    "Full Stack Engineer",
    "Full Stack Developer",
    "TypeScript Developer",
    "React Developer",
    "Node.js Developer",
    "MERN Stack Developer",
    "Software Engineer",
    "Backend Developer",
    "Frontend Developer",
    "NymCard",
    "BNPL Developer",
    "Fintech Engineer",
    "GraphQL Developer",
    "PostgreSQL",
    "AWS Developer",
    "AI Solutions Engineer",
    "Fraud Detection Engineer",
    "Remote Developer",
    "India Software Engineer",
    "Dubai Developer",
    "kordrun",
    "PostMint",
    "React Native Developer",
    "Next.js Developer",
    "Express.js Developer",
    "Microservices Engineer",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.title}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.title}`,
    description: siteConfig.description,
  },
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
  alternates: {
    canonical: siteConfig.url,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
    },
    {
      "@type": "ProfilePage",
      mainEntity: {
        "@type": "Person",
        name: siteConfig.name,
        jobTitle: siteConfig.title,
        description: siteConfig.description,
        url: siteConfig.url,
        image: `${siteConfig.url}/images/profile.jpeg`,
        sameAs: [siteConfig.links.github, siteConfig.links.linkedin, siteConfig.links.x, siteConfig.links.linktree],
        knowsAbout: [
          "TypeScript",
          "React",
          "Node.js",
          "Express",
          "PostgreSQL",
          "MongoDB",
          "GraphQL",
          "REST APIs",
          "AWS",
          "Docker",
          "Microservices",
          "React Native",
          "Next.js",
          "Python",
          "AI Solutions",
          "BNPL Systems",
          "Fraud Detection",
          "Fintech",
        ],
        worksFor: {
          "@type": "Organization",
          name: "NymCard",
          url: "https://nymcard.com",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Gyan Ganga Institute of Technology and Sciences",
        },
        address: {
          "@type": "PostalAddress",
          addressCountry: "IN",
        },
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${caveat.variable} ${gochi.variable} ${quicksand.variable} ${jetbrains.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
