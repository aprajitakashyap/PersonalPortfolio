"use client";

import { ArrowDown } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/common/Container";
import { SocialLinks } from "@/components/common/SocialLinks";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/personal";

const HERO_IMAGE_WIDTHS = [360, 480, 640, 720] as const;
const HERO_IMAGE_SIZES = "(min-width: 1024px) 420px, (min-width: 640px) 480px, 100vw";
const heroAvifSrcSet = HERO_IMAGE_WIDTHS.map(
  (width) => `/images/hero-${width}.avif ${width}w`
).join(", ");
const heroWebpSrcSet = HERO_IMAGE_WIDTHS.map(
  (width) => `/images/hero-${width}.webp ${width}w`
).join(", ");

const stats = [
  { value: "02", label: "Internships" },
  { value: "02", label: "Systems built" },
  { value: "01", label: "Publication" },
  { value: "8.63", label: "CGPA / 10" },
];

const milestones = [
  { year: "2023", text: "B.Tech CSE — UPES Dehradun" },
  { year: "2024", text: "Springer chapter — IoT & UAV" },
  { year: "2026", text: "Xebia · Naiyo24 internships" },
  { year: "2026", text: "InsightLoop · MarketMesh" },
];

export const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden">
      <Container>
        <div className="grid gap-12 pb-12 pt-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.55fr)] lg:items-start lg:gap-16 lg:pb-16 lg:pt-10">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-border/70 pb-3 meta text-text-muted">
              <span>Portfolio / 2026</span>
              <span>Dehradun, IN · 30.3°N 78.0°E</span>
            </div>

            <h1 className="mt-9">
              <span className="meta block text-signal">
                Aprajita Kashyap — Software Engineer
              </span>
              <span className="display-tight mt-4 block text-[clamp(2.15rem,5.2vw,4.6rem)] font-semibold text-ink">
                <span className="block">Full-stack systems,</span>
                <span className="block">from the data model</span>
                <span className="block">
                  to the last <span className="text-signal">100 ms</span>.
                </span>
              </span>
            </h1>

            <div className="mt-9 grid gap-x-8 gap-y-4 border-t border-border/70 pt-6 sm:grid-cols-[170px_minmax(0,1fr)]">
              <p className="meta text-text-muted">
                Software Engineer
                <br />
                Full-Stack Developer
              </p>
              <p className="max-w-xl text-[15px] leading-7 text-text-secondary">
                {personalInfo.intro[0]}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-4">
              <Button asChild size="lg" className="group h-11 rounded-sm px-6 font-geist text-sm font-medium">
                <Link href="#projects">
                  {personalInfo.primaryCtaLabel}
                  <ArrowDown
                    className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-11 rounded-sm border-border px-6 font-geist text-sm font-medium text-text-primary hover:bg-card"
              >
                <Link href={personalInfo.resumeUrl}>
                  {personalInfo.secondaryCtaLabel}
                </Link>
              </Button>
              <span className="meta inline-flex items-center gap-2 text-text-secondary">
                <span
                  className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal"
                  aria-hidden="true"
                />
                {personalInfo.availability}
              </span>
            </div>

            <div className="mt-9 flex items-center gap-5">
              <SocialLinks linkClassName="meta text-text-muted hover:text-signal" />
              <span className="hidden h-px flex-1 bg-border/70 sm:block" />
              <a
                href="#about"
                className="group hidden items-center gap-2 meta text-text-muted transition-colors hover:text-signal sm:inline-flex"
              >
                Read on
                <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Record plate */}
          <figure className="relative mx-auto w-full max-w-[360px] lg:mx-0 lg:max-w-none">
            <span className="absolute -left-2 -top-2 z-10 h-3 w-3 border-l border-t border-signal" aria-hidden="true" />
            <span className="absolute -right-2 -top-2 z-10 h-3 w-3 border-r border-t border-signal" aria-hidden="true" />
            <span className="absolute -bottom-2 -left-2 z-10 h-3 w-3 border-b border-l border-signal" aria-hidden="true" />
            <span className="absolute -bottom-2 -right-2 z-10 h-3 w-3 border-b border-r border-signal" aria-hidden="true" />

            <div className="border border-border/80 bg-card p-2">
              <link
                rel="preload"
                as="image"
                type="image/avif"
                href="/images/hero-720.avif"
                imageSrcSet={heroAvifSrcSet}
                imageSizes={HERO_IMAGE_SIZES}
                fetchPriority="high"
              />
              <picture>
                <source type="image/avif" srcSet={heroAvifSrcSet} sizes={HERO_IMAGE_SIZES} />
                <source type="image/webp" srcSet={heroWebpSrcSet} sizes={HERO_IMAGE_SIZES} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero-720.webp"
                  srcSet={heroWebpSrcSet}
                  sizes={HERO_IMAGE_SIZES}
                  alt={`${personalInfo.name} professional photograph`}
                  width={755}
                  height={800}
                  className="aspect-[4/5] h-auto w-full object-cover object-top"
                  style={{ filter: "saturate(0.9) contrast(1.03)" }}
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
            </div>

            <figcaption className="mt-3 flex items-start justify-between gap-4 border-t border-border/70 pt-3 meta text-text-muted">
              <span>
                Aprajita Kashyap
                <br />
                B.Tech CSE · UPES
              </span>
              <span className="inline-flex items-center gap-2 text-signal">
                <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                Available
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Readout */}
        <div className="grid grid-cols-2 border-y border-border/70 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex items-baseline gap-3 py-6 ${
                index > 0 ? "sm:border-l sm:border-border/70 sm:pl-6" : ""
              } ${index % 2 === 1 ? "border-l border-border/70 pl-5 sm:pl-6" : ""}`}
            >
              <span className="font-display text-3xl font-semibold leading-none tracking-[-0.04em] text-ink sm:text-4xl">
                {stat.value}
              </span>
              <span className="meta text-text-muted">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Real chronology, not decoration */}
        <div className="grid gap-5 py-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {milestones.map((milestone) => (
            <div key={`${milestone.year}-${milestone.text}`} className="relative border-l border-border/70 pl-4">
              <span className="absolute -left-[3px] top-1.5 h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
              <p className="meta text-signal">{milestone.year}</p>
              <p className="mt-1 text-sm leading-6 text-text-secondary">{milestone.text}</p>
            </div>
          ))}
        </div>
      </Container>

      <TechMarquee />
    </section>
  );
};
