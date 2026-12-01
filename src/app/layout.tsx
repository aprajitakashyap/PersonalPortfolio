import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { seoConfig, siteConfig } from "@/config";
import { CustomCursor } from "@/components/common/CustomCursor";
import { MotionProvider } from "@/components/common/MotionProvider";
import "@/styles/globals.css";

// Self-hosted latin subsets. Keeping the fonts local makes the production
// build deterministic and removes a build-time dependency on the Google Fonts
// API (which intermittently fails and blocks deploys).
const inter = localFont({
  src: "../fonts/inter-100-900-normal.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const outfit = localFont({
  src: "../fonts/outfit-100-900-normal.woff2",
  weight: "100 900",
  variable: "--font-outfit",
  display: "swap",
});

const cormorant = localFont({
  src: "../fonts/cormorant-600-italic.woff2",
  weight: "300 700",
  style: "italic",
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: seoConfig.title.default,
    template: seoConfig.title.template,
  },
  description: seoConfig.description,
  keywords: [...seoConfig.keywords],
  alternates: seoConfig.alternates,
  openGraph: seoConfig.openGraph,
  twitter: seoConfig.twitter,
  metadataBase: new URL(siteConfig.url),
  applicationName: "Aprajita Kashyap Portfolio",
  authors: [{ name: siteConfig.author, url: siteConfig.url }],
  creator: siteConfig.author,
  publisher: siteConfig.author,
  category: "technology",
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
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F3E7D8",
  colorScheme: "light",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.author,
  url: siteConfig.url,
  email: `mailto:${siteConfig.email}`,
  jobTitle: "Software Engineer & Full-Stack Developer",
  sameAs: [
    "https://github.com/aprajitakashyap",
    "https://linkedin.com/in/aprajitakashyap",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${inter.variable} ${cormorant.variable} font-inter antialiased`}
      >
        <script
          type="application/ld+json"
          // Static, build-time content: no user input is interpolated.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-card focus:px-4 focus:py-2 focus:text-text-primary focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-accent-primary"
        >
          Skip to content
        </a>
        <MotionProvider>
          <CustomCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
