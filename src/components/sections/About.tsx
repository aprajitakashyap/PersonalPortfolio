"use client";

import { useRef } from "react";
import { m as motion, useInView, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { BotanicalSprig, CoffeeRing } from "@/components/common/Motifs";
import { personalInfo } from "@/data/personal";
import { techStack } from "@/data/technologies";

const toolkit = [
  {
    label: "Languages",
    items: techStack.filter((tech) => tech.category === "Language"),
  },
  {
    label: "Frontend",
    items: techStack.filter((tech) => tech.category === "Frontend"),
  },
  {
    label: "Backend",
    items: techStack.filter((tech) => tech.category === "Backend"),
  },
  {
    label: "Data",
    items: techStack.filter((tech) => tech.category === "Database"),
  },
  {
    label: "Tools & AI",
    items: techStack.filter((tech) =>
      ["Tools", "AI Tools", "Cloud"].includes(tech.category)
    ),
  },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section
      id="about"
      className="relative overflow-hidden border-t border-border/70 bg-[var(--tint-mint)]"
    >
      <BotanicalSprig
        className="pointer-events-none absolute -bottom-10 right-4 hidden h-72 w-auto rotate-12 text-accent-secondary/20 lg:block"
      />
      <CoffeeRing className="pointer-events-none absolute -left-16 top-10 hidden h-48 w-48 text-accent-warm/20 lg:block" />
      <Container>
        <motion.div
          ref={ref}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
        >
          <div>
            <div className="flex items-center gap-3 font-geist text-[0.62rem] font-medium uppercase tracking-[0.24em] text-text-muted">
              <span className="h-px w-10 bg-accent-primary/50" aria-hidden="true" />
              <span className="text-accent-primary">02</span>
              <span>About</span>
            </div>

            <h2 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-bold italic leading-[1.02] tracking-[-0.02em] text-text-primary sm:text-5xl">
              Engineering with a product mindset.
            </h2>

            <p className="mt-6 text-base leading-7 text-text-secondary">
              {personalInfo.intro[1]}
            </p>
            <p className="mt-4 text-base leading-7 text-text-secondary">
              I care about the whole path — from data models and API contracts
              to the small interface details that make a product feel considered.
            </p>

            <a
              href="#projects"
              className="group mt-8 inline-flex items-center gap-2 border-b border-accent-primary/40 pb-1 font-geist text-sm font-medium text-text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
            >
              See selected work
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          <div className="relative grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--card-border)] bg-card/85 p-6 shadow-[0_2px_14px_rgba(93,90,156,0.08)] sm:col-span-2">
              <div className="flex items-center justify-between gap-4">
                <p className="font-geist text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-accent-primary">
                  Toolkit
                </p>
                <span className="font-[family-name:var(--font-hand)] text-lg text-accent-secondary/80">
                  things I reach for
                </span>
              </div>
              <div className="mt-5 space-y-4">
                {toolkit.map((group) => (
                  <div key={group.label} className="grid gap-2 sm:grid-cols-[90px_1fr]">
                    <p className="font-geist text-[0.58rem] font-medium uppercase tracking-[0.18em] text-text-muted">
                      {group.label}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item.id}
                          className="rounded-full border border-border/70 bg-background/60 px-2.5 py-1 font-geist text-[0.68rem] font-medium text-text-secondary"
                        >
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-[var(--card-border)] bg-gradient-to-br from-[#FBFFFD] to-[var(--tint-peach)] p-6 shadow-[0_2px_14px_rgba(93,90,156,0.08)]">
              <p className="font-geist text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-accent-primary">
                Focus
              </p>
              <p className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold italic leading-tight text-text-primary">
                Full-stack products, REST APIs & AI-assisted workflows.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-[var(--card-border)] bg-gradient-to-br from-[#FBFFFD] to-[var(--tint-butter)] p-6 shadow-[0_2px_14px_rgba(93,90,156,0.08)]">
              <p className="font-geist text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-accent-primary">
                Currently
              </p>
              <p className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold italic leading-tight text-text-primary">
                B.Tech CSE at UPES Dehradun
              </p>
              <p className="mt-2 font-geist text-xs uppercase tracking-[0.16em] text-text-muted">
                CGPA 8.63 / 10 · 2023 — Present
              </p>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
