"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/common/Container";
import { SocialLinks } from "@/components/common/SocialLinks";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { Button } from "@/components/ui/button";
import {
  BotanicalSprig,
  CatDoodle,
  FlowerMark,
} from "@/components/common/Motifs";
import { personalInfo } from "@/data/personal";

const HERO_IMAGE_WIDTHS = [360, 480, 640, 720] as const;
const HERO_IMAGE_SIZES = "(min-width: 1024px) 560px, (min-width: 640px) 480px, 100vw";
const heroAvifSrcSet = HERO_IMAGE_WIDTHS.map(
  (width) => `/images/hero-${width}.avif ${width}w`
).join(", ");
const heroWebpSrcSet = HERO_IMAGE_WIDTHS.map(
  (width) => `/images/hero-${width}.webp ${width}w`
).join(", ");

const stats = [
  { value: "2", label: "Internships" },
  { value: "2", label: "Projects" },
  { value: "1", label: "Publication" },
  { value: "8.63", label: "CGPA / 10" },
];

export const Hero = () => {
  const [firstName, ...rest] = personalInfo.name.split(" ");
  const lastName = rest.join(" ");

  return (
    <section id="home" className="relative overflow-hidden">
      <Container>
        <div className="grid gap-10 pt-10 pb-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-8 lg:pt-14 lg:pb-16">
          {/* Editorial intro */}
          <div className="relative z-10">
            <div className="flex items-center gap-3 font-geist text-[0.62rem] font-medium uppercase tracking-[0.24em] text-text-muted">
              <span className="h-px w-10 bg-accent-primary/50" aria-hidden="true" />
              <span className="text-accent-primary">01</span>
              <span>Introduction</span>
            </div>

            <p className="mt-8 font-[family-name:var(--font-hand)] text-3xl text-accent-secondary sm:text-4xl">
              {personalInfo.greeting}
            </p>

            <h1 className="mt-2 font-[family-name:var(--font-display)] text-[clamp(3.4rem,8.5vw,7.2rem)] font-bold italic leading-[0.88] tracking-[-0.03em] text-text-primary">
              <span className="block">{firstName}</span>
              <span className="block text-accent-primary">{lastName}</span>
            </h1>

            <p className="mt-8 max-w-xl font-[family-name:var(--font-display)] text-3xl font-semibold italic leading-[1.1] text-text-primary sm:text-4xl">
              {personalInfo.headline}
            </p>

            <p className="mt-5 max-w-lg text-base leading-7 text-text-secondary">
              {personalInfo.intro[0]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="group h-11 rounded-full px-6 font-geist text-sm font-medium"
              >
                <Link href="#projects">
                  Explore work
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
                className="h-11 rounded-full border-border px-6 font-geist text-sm font-medium text-text-primary hover:bg-card"
              >
                <Link href={personalInfo.resumeUrl}>
                  {personalInfo.secondaryCtaLabel}
                </Link>
              </Button>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent-primary/25 px-4 py-2 font-geist text-xs font-medium text-text-secondary">
                <span
                  className="h-2 w-2 animate-pulse rounded-full bg-accent-primary"
                  aria-hidden="true"
                />
                {personalInfo.availability}
              </span>
            </div>

            <div className="mt-8 flex items-center gap-5">
              <SocialLinks
                linkClassName="text-[0.72rem] font-medium uppercase tracking-[0.16em] text-text-muted hover:text-accent-primary"
              />
              <span className="hidden h-px flex-1 bg-border/60 sm:block" />
              <a
                href="#about"
                className="group hidden items-center gap-2 font-geist text-[0.62rem] font-medium uppercase tracking-[0.18em] text-text-muted transition-colors hover:text-accent-primary sm:inline-flex"
              >
                Scroll
                <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Portrait postcard */}
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div
              className="absolute -inset-8 -z-10 hidden rounded-full bg-[var(--tint-lilac)]/70 blur-3xl lg:block"
              aria-hidden="true"
            />
            <BotanicalSprig
              className="pointer-events-none absolute -left-10 -top-10 hidden h-64 w-auto -rotate-12 text-accent-secondary/25 lg:block"
            />
            <div
              className="absolute -left-4 top-6 hidden h-[92%] w-full rounded-[2rem] border border-accent-secondary/25 lg:block"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-[var(--card-border)] bg-[var(--background-card)] p-3 shadow-[0_24px_70px_rgba(93,90,156,0.16)]">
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
                <source
                  type="image/avif"
                  srcSet={heroAvifSrcSet}
                  sizes={HERO_IMAGE_SIZES}
                />
                <source
                  type="image/webp"
                  srcSet={heroWebpSrcSet}
                  sizes={HERO_IMAGE_SIZES}
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero-720.webp"
                  srcSet={heroWebpSrcSet}
                  sizes={HERO_IMAGE_SIZES}
                  alt={`${personalInfo.name} professional photograph`}
                  width={755}
                  height={800}
                  className="h-auto w-full rounded-[1.4rem] object-contain object-bottom"
                  style={{ filter: "sepia(0.12) saturate(0.95) contrast(1.02)" }}
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>

              <div className="absolute left-6 top-7 rounded-full bg-[var(--background-card)]/90 px-3 py-1 font-geist text-[0.55rem] font-medium uppercase tracking-[0.2em] text-text-secondary backdrop-blur">
                Portrait / 2026
              </div>

              <div className="absolute right-5 top-6 rotate-2 rounded-lg border border-[var(--card-border)] bg-[var(--background-card)]/95 px-3 py-2 shadow-sm backdrop-blur">
                <div className="flex items-center gap-1.5">
                  <FlowerMark className="h-3 w-3 text-accent-secondary" />
                  <p className="font-geist text-[0.42rem] font-medium uppercase tracking-[0.18em] text-text-muted">
                    Node 01
                  </p>
                </div>
                <div className="mt-1 flex items-center gap-1.5">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent-primary"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-display)] text-sm font-semibold italic text-text-primary">
                    India
                  </span>
                </div>
                <p className="mt-1 font-geist text-[0.38rem] font-medium uppercase tracking-[0.16em] text-text-muted">
                  30.3°N · 78.0°E
                </p>
              </div>

              <div className="absolute inset-x-6 bottom-5">
                <span className="font-[family-name:var(--font-display)] text-lg font-semibold italic text-text-primary">
                  Based in {personalInfo.location}
                </span>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-3 hidden rotate-3 rounded-xl border border-[var(--card-border)] bg-card px-4 py-2 shadow-[0_8px_24px_rgba(93,90,156,0.14)] lg:block">
              <div className="flex items-start gap-3">
                <div>
                  <p className="font-geist text-[0.52rem] font-medium uppercase tracking-[0.2em] text-text-muted">
                    Currently
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-semibold italic text-text-primary">
                    B.Tech CSE · UPES
                  </p>
                </div>
                <CatDoodle className="h-8 w-8 shrink-0 text-accent-primary/60" />
              </div>
            </div>

            <a
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 font-geist text-[0.62rem] font-medium uppercase tracking-[0.18em] text-text-muted transition-colors hover:text-accent-primary lg:absolute lg:-bottom-14 lg:right-0 lg:mt-0"
            >
              Start a conversation
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* At-a-glance stats */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border/70 py-8 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-2">
              <span className="font-[family-name:var(--font-display)] text-4xl font-bold italic leading-none text-accent-primary">
                {stat.value}
              </span>
              <span className="font-geist text-[0.6rem] font-medium uppercase tracking-[0.18em] text-text-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </Container>

      <TechMarquee />
    </section>
  );
};
