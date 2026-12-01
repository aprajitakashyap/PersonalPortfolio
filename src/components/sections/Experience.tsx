"use client";

import { MapPin } from "lucide-react";
import { m as motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { experiences } from "@/data/experience";

export function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <Section id="experience" className="border-t border-border/70">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3 font-geist text-[0.62rem] font-medium uppercase tracking-[0.24em] text-text-muted">
              <span className="h-px w-10 bg-accent-primary/50" aria-hidden="true" />
              <span className="text-accent-primary">04</span>
              <span>Experience</span>
            </div>
            <h2 className="mt-5 font-[family-name:var(--font-cormorant)] text-4xl font-bold italic leading-[1.02] tracking-[-0.02em] text-text-primary sm:text-5xl">
              Where I&apos;ve worked.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-text-secondary sm:text-right">
            Internships that shaped how I build, review and ship software.
          </p>
        </div>

        <div className="mt-10 border-t border-border/70">
          {experiences.map((experience, index) => {
            const duration = experience.endDate
              ? `${experience.startDate} — ${experience.endDate}`
              : `${experience.startDate} — Present`;

            return (
              <motion.article
                key={experience.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={
                  prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                }
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.4,
                  ease: "easeOut",
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                }}
                className="group grid gap-5 border-b border-border/70 py-8 transition-colors duration-300 md:grid-cols-[180px_1fr] md:gap-10 md:py-10"
              >
                <div>
                  <p className="font-geist text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-accent-primary">
                    0{index + 1}
                  </p>
                  <p className="mt-2 font-geist text-sm font-medium text-text-secondary">
                    {duration}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 font-geist text-xs text-text-muted">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {experience.location}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-[family-name:var(--font-cormorant)] text-2xl font-bold italic leading-tight text-text-primary sm:text-3xl">
                      {experience.role}
                    </h3>
                    <span className="font-geist text-sm font-semibold text-accent-primary">
                      {experience.company}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-text-secondary">
                    {experience.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {experience.achievements.map((achievement, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm leading-6 text-text-secondary"
                      >
                        <span
                          className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent-primary/70"
                          aria-hidden="true"
                        />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
