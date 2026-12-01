"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github, Lock } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { BotanicalSprig } from "@/components/common/Motifs";
import { projects } from "@/data/projects";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

function projectHost(project: Project) {
  try {
    return project.liveUrl
      ? new URL(project.liveUrl).hostname.replace(/^www\./, "")
      : "github.com/aprajitakashyap";
  } catch {
    return "github.com/aprajitakashyap";
  }
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;
  const host = projectHost(project);
  const href = project.liveUrl || project.githubUrl;

  return (
    <article className="group grid gap-8 border-t border-border/70 py-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-14 lg:py-16">
      <div className={cn(reversed && "lg:order-2")}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-geist text-[0.6rem] font-medium uppercase tracking-[0.2em] text-text-muted">
          <span className="text-accent-primary">0{index + 1}</span>
          <span>{project.date}</span>
          {project.featured ? (
            <span className="rounded-full border border-accent-primary/30 bg-accent-primary/5 px-2.5 py-0.5 text-accent-primary">
              Featured
            </span>
          ) : null}
        </div>

        <h3 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-bold italic leading-[1.02] tracking-[-0.02em] text-text-primary sm:text-5xl">
          {project.title}
        </h3>

        <p className="mt-4 max-w-lg text-sm leading-7 text-text-secondary sm:text-base">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border/70 bg-background/60 px-2.5 py-1 font-geist text-[0.68rem] font-medium text-text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-5">
          {project.githubUrl ? (
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 font-geist text-sm font-semibold text-text-primary transition-colors hover:text-accent-primary"
              data-cursor-hover
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-card/70">
                <Github className="h-4 w-4" aria-hidden="true" />
              </span>
              View source
            </Link>
          ) : null}
          {project.liveUrl ? (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-1.5 font-geist text-sm font-semibold text-accent-primary transition-colors hover:text-accent-secondary"
              data-cursor-hover
            >
              Live demo
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ) : null}
        </div>
      </div>

      <div className={cn("relative", reversed && "lg:order-1")}>
        <div className="relative overflow-hidden rounded-[1.5rem] border border-[var(--card-border)] bg-card shadow-[0_10px_40px_rgba(93,90,156,0.1)] transition-shadow duration-500 ease-out group-hover:shadow-[0_20px_60px_rgba(93,90,156,0.16)]">
          <div className="flex h-9 items-center gap-1.5 border-b border-border/60 bg-secondary/50 px-4">
            <span className="h-2 w-2 rounded-full bg-[#5D5A9C]" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-[#E7A77C]" aria-hidden="true" />
            <span className="h-2 w-2 rounded-full bg-[#356E5F]" aria-hidden="true" />
            <span className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/70 px-3 py-0.5 font-geist text-[0.58rem] text-text-muted">
              <Lock className="h-2.5 w-2.5" aria-hidden="true" />
              {host}
            </span>
            <span className="w-8" aria-hidden="true" />
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#FBFFFD] to-[var(--tint-peach)]">
            {project.coverImage ? (
              <Image
                src={project.coverImage}
                alt={`${project.title} project preview`}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                sizes="(min-width: 1024px) 620px, 100vw"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary to-background/60">
                <span className="font-[family-name:var(--font-display)] text-8xl font-bold italic text-accent-primary/25">
                  {project.title.charAt(0)}
                </span>
              </div>
            )}

            {href ? (
              <Link
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 z-20 flex items-end justify-end bg-gradient-to-t from-text-primary/40 via-text-primary/5 to-transparent p-4 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 focus-visible:opacity-100"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-card/95 px-3 py-1.5 font-geist text-[0.68rem] font-semibold text-text-primary shadow-sm">
                  View project
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

export function SelectedWork() {
  return (
    <Section
      id="projects"
      className="relative overflow-hidden border-t border-border/70 bg-[var(--tint-peach)]"
    >
      <BotanicalSprig className="pointer-events-none absolute -left-8 bottom-10 hidden h-64 w-auto -rotate-12 text-accent-secondary/20 lg:block" />
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3 font-geist text-[0.62rem] font-medium uppercase tracking-[0.24em] text-text-muted">
              <span className="h-px w-10 bg-accent-primary/50" aria-hidden="true" />
              <span className="text-accent-primary">03</span>
              <span>Selected work</span>
            </div>
            <h2 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-bold italic leading-[1.02] tracking-[-0.02em] text-text-primary sm:text-5xl">
              Things I&apos;ve built.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-text-secondary sm:text-right">
            Two flagship builds across AI product intelligence and real-time
            hyperlocal marketplaces.
          </p>
        </div>

        <div className="mt-10">
          {projects.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-border/70 pt-8 sm:flex-row">
          <p className="font-geist text-sm text-text-muted">
            {projects.length} selected projects · more experiments on GitHub
          </p>
          <Link
            href="https://github.com/aprajitakashyap"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-geist text-sm font-semibold text-text-primary transition-colors hover:text-accent-primary"
            data-cursor-hover
          >
            Visit GitHub
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
