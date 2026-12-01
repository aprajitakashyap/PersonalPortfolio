"use client";

import { BookOpen, GraduationCap } from "lucide-react";
import { m as motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { achievements } from "@/data/achievements";

const publication = achievements[0];
const education = achievements[1];

export function RecognitionSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="recognition" className="border-t border-border/70 bg-secondary/30">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3 font-geist text-[0.62rem] font-medium uppercase tracking-[0.24em] text-text-muted">
              <span className="h-px w-10 bg-accent-primary/50" aria-hidden="true" />
              <span className="text-accent-primary">05</span>
              <span>Recognition</span>
            </div>
            <h2 className="mt-5 font-[family-name:var(--font-cormorant)] text-4xl font-bold italic leading-[1.02] tracking-[-0.02em] text-text-primary sm:text-5xl">
              Proof of work.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-text-secondary sm:text-right">
            A published research chapter and the academic record behind the
            engineering work.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col justify-between rounded-2xl border border-[var(--card-border)] bg-gradient-to-br from-[#FFF9F0] via-[#FBF0E3] to-[#F5E6D4] p-7 shadow-[0_2px_14px_rgba(168,71,39,0.08)] sm:p-8"
          >
            <div>
              <p className="font-geist text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-accent-primary">
                Academic record
              </p>
              <p className="mt-6 font-[family-name:var(--font-cormorant)] text-7xl font-bold italic leading-none text-accent-primary sm:text-8xl">
                8.63
              </p>
              <p className="mt-2 font-geist text-[0.62rem] font-medium uppercase tracking-[0.2em] text-text-muted">
                CGPA / 10
              </p>
            </div>
            <div className="mt-8">
              <p className="font-geist text-sm font-semibold text-text-primary">
                B.Tech Computer Science &amp; Engineering
              </p>
              <p className="mt-1 font-geist text-xs text-text-muted">
                UPES Dehradun · Aug 2023 — Present
              </p>
            </div>
          </motion.div>

          <div className="space-y-6">
            <motion.article
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.05 }}
              className="rounded-2xl border border-[var(--card-border)] bg-card/80 p-6 shadow-[0_2px_14px_rgba(168,71,39,0.07)] sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-background/60 text-accent-primary">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="font-geist text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-accent-primary">
                  Springer publication · 2024
                </p>
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-cormorant)] text-2xl font-bold italic leading-tight text-text-primary">
                Navigating the Urban Landscape: IoT &amp; UAV Integration in
                Smart Cities
              </h3>
              <p className="mt-3 text-sm leading-7 text-text-secondary">
                {publication.description}
              </p>
            </motion.article>

            <motion.article
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={
                prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
              className="rounded-2xl border border-[var(--card-border)] bg-card/80 p-6 shadow-[0_2px_14px_rgba(168,71,39,0.07)] sm:p-7"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-background/60 text-accent-primary">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <p className="font-geist text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-accent-primary">
                  Education
                </p>
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-cormorant)] text-2xl font-bold italic leading-tight text-text-primary">
                B.Tech Computer Science &amp; Engineering (Full Stack)
              </h3>
              <p className="mt-3 text-sm leading-7 text-text-secondary">
                {education.description}
              </p>
            </motion.article>
          </div>
        </div>
      </Container>
    </Section>
  );
}
