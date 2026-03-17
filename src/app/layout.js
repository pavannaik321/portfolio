import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pavannaik.in";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pavan Naik | Software Engineer & Full Stack Developer",
    template: "%s | Pavan Naik",
  },
  description:
    "Pavan Naik is a Software Engineer with 2+ years of experience building scalable web apps, SaaS products, and APIs using React, Next.js, Node.js, MongoDB, and AWS. Available for freelance and full-time opportunities.",
  keywords: [
    "Pavan Naik",
    "Pavan",
    "Naik",
    "pavan naik developer",
    "pavan naik software engineer",
    "pavan naik portfolio",
    "pavannaik",
    "Software Engineer",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Web Developer India",
    "Colour Moon Technologies",
    "Cybomb Technologies",
    "Vishakhapatnam developer",
    "India software engineer",
    "freelance web developer",
    "SaaS developer",
    "JavaScript developer",
    "TypeScript developer",
    "MongoDB developer",
    "AWS developer",
    "Flutter developer",
    "backend developer",
    "frontend developer",
    "hire software engineer india",
  ],
  authors: [{ name: "Pavan Naik", url: siteUrl }],
  creator: "Pavan Naik",
  publisher: "Pavan Naik",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Pavan Naik | Software Engineer",
    title: "Pavan Naik | Software Engineer & Full Stack Developer",
    description:
      "Pavan Naik — Software Engineer with 2+ years building scalable web apps, SaaS platforms, and APIs using React, Next.js, Node.js, MongoDB, and AWS.",
    images: [
      {
        url: "/profile/pavan.jpeg",
        width: 1200,
        height: 630,
        alt: "Pavan Naik - Software Engineer",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pavan Naik | Software Engineer & Full Stack Developer",
    description:
      "Software Engineer with 2+ years building scalable web apps using React, Next.js, Node.js, and AWS.",
    images: ["/profile/pavan.jpeg"],
    creator: "@pavannaik",
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "technology",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pavan Naik",
  url: siteUrl,
  image: `${siteUrl}/profile/pavan.jpeg`,
  sameAs: [
    "https://www.linkedin.com/in/pavannaik",
    "https://github.com/pavannaik",
    "https://twitter.com/pavannaik",
  ],
  jobTitle: "Software Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Colour Moon Technologies Pvt Ltd",
  },
  description:
    "Software Engineer with 2+ years of experience in full-stack web development, specializing in React, Next.js, Node.js, MongoDB, AWS, and Docker.",
  knowsAbout: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "MongoDB",
    "AWS",
    "Docker",
    "Full Stack Development",
    "Software Engineering",
    "REST APIs",
    "GraphQL",
    "Flutter",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vishakhapatnam",
    addressCountry: "IN",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Pavan Naik Portfolio",
  url: siteUrl,
  description:
    "Portfolio website of Pavan Naik, Software Engineer specializing in full-stack web development.",
  author: {
    "@type": "Person",
    name: "Pavan Naik",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#151312" />
        <meta name="msapplication-TileColor" content="#151312" />
        <meta name="geo.region" content="IN-AP" />
        <meta name="geo.placename" content="Vishakhapatnam" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#151312] text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
