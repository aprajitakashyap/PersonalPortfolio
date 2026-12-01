"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { projects } from "@/data/projects";
import type { Project } from "@/types";

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const href = project.liveUrl || project.githubUrl;

  return (
    <article className="group grid gap-8 border-t border-border/70 py-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start lg:gap-14 lg:py-14">
      <div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 meta text-text-muted">
          <span className="text-accent-primary">R-0{index + 1}</span>
          <span>{project.date}</span>
          {project.featured ? (
            <span className="text-accent-primary">Flagship</span>
          ) : null}
        </div>

        <h3 className="display-tight mt-4 text-3xl font-semibold text-text-primary sm:text-4xl">
          {project.title}
        </h3>

        <p className="mt-2 meta text-text-muted">{project.shortDescription}</p>

        <p className="mt-5 max-w-xl text-sm leading-7 text-text-secondary">
          {project.description}
        </p>

        <p className="mt-5 max-w-xl text-xs leading-6 text-text-muted">
          {project.performanceMetrics}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 meta text-text-muted">
          {project.tags.map((tag, tagIndex) => (
            <span key={tag} className="inline-flex items-center gap-2">
              {tagIndex > 0 ? (
                <span className="text-border" aria-hidden="true">
                  /
                </span>
              ) : null}
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-6">
          {project.githubUrl ? (
            <Link
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 meta text-text-primary transition-colors hover:text-accent-primary"
              data-cursor-hover
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              Source
            </Link>
          ) : null}
          {project.liveUrl ? (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 meta text-accent-primary transition-colors hover:text-accent-secondary"
              data-cursor-hover
            >
              Live demo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
      </div>

      <div>
        <div className="border border-border/80 bg-card p-2">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-background-secondary">
            {project.coverImage ? (
              <Image
                src={project.coverImage}
                alt={`${project.title} project preview`}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                sizes="(min-width: 1024px) 640px, 100vw"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-8xl font-semibold text-accent-primary/20">
                  {project.title.charAt(0)}
                </span>
              </div>
            )}

            {href ? (
              <Link
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 z-20 flex items-end justify-end p-3 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 focus-visible:opacity-100"
                aria-label={`Open ${project.title}`}
              >
                <span className="inline-flex items-center gap-1.5 border border-border/80 bg-background/95 px-3 py-1.5 meta text-text-primary">
                  Open
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ) : null}
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between gap-4 meta text-text-muted">
          <span>{project.featured ? "Primary record" : "Secondary record"}</span>
          <span>{project.tags.length} technologies</span>
        </div>
      </div>
    </article>
  );
}

export function SelectedWork() {
  return (
    <Section id="projects" className="relative border-b border-border/70">
      <Container>
        <SectionHeading
          index="03"
          label="Selected work"
          title="Two systems, measured."
          description="One turns scattered customer feedback into structured product intelligence. The other runs live reverse auctions between nearby buyers and vendors."
        />

        <div className="mt-12">
          {projects.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-border/70 pt-6 sm:flex-row sm:items-center">
          <p className="meta text-text-muted">
            {projects.length} records · more on GitHub
          </p>
          <Link
            href="https://github.com/aprajitakashyap"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 meta text-text-primary transition-colors hover:text-accent-primary"
            data-cursor-hover
          >
            github.com/aprajitakashyap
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
