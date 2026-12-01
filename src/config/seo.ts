import type { Metadata } from "next";
import { siteConfig } from "./site";

const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${siteConfig.author} — Software Engineer & Full-Stack Developer`,
};

export const seoConfig = {
  title: {
    default: "Aprajita Kashyap | Software Engineer & Full-Stack Developer",
    template: "%s | Aprajita Kashyap",
  } satisfies Metadata["title"],
  description:
    "Computer Science Undergraduate portfolio showcasing full-stack applications, RESTful APIs, internships, and research.",
  keywords: [
    "Aprajita Kashyap",
    "software engineer",
    "full stack developer",
    "React",
    "Node.js",
    "Express.js",
    "Java",
    "Python",
    "Flutter",
  ],
  alternates: {
    canonical: "/",
  } satisfies Metadata["alternates"],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: "Aprajita Kashyap Portfolio",
    title: "Aprajita Kashyap | Software Engineer & Full-Stack Developer",
    description:
      "Computer Science Undergraduate portfolio showcasing full-stack applications, RESTful APIs, internships, and research.",
    images: [ogImage],
  } satisfies Metadata["openGraph"],
  twitter: {
    card: "summary_large_image",
    title: "Aprajita Kashyap | Software Engineer & Full-Stack Developer",
    description:
      "Computer Science Undergraduate portfolio showcasing full-stack applications, RESTful APIs, internships, and research.",
    images: [ogImage.url],
  } satisfies Metadata["twitter"],
} as const;
