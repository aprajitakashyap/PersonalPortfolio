import { MapPin } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { experiences } from "@/data/experience";

export function ExperienceSection() {
  return (
    <Section id="experience" className="border-b border-border/70 bg-background-secondary/40">
      <Container>
        <SectionHeading
          index="04"
          label="Experience"
          title="Two eight-week internships."
          description="Backend API work at Xebia, cross-platform UI at Naiyo24 — both inside Agile teams and Git-based workflows."
        />

        <div className="mt-12">
          {experiences.map((experience, index) => {
            const duration = experience.endDate
              ? `${experience.startDate} — ${experience.endDate}`
              : `${experience.startDate} — Present`;

            return (
              <article
                key={experience.id}
                className="grid gap-5 border-t border-border/70 py-8 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10 md:py-10"
              >
                <div className="md:border-r md:border-border/70 md:pr-6">
                  <p className="meta text-accent-primary">{duration}</p>
                  <p className="mt-3 text-sm font-semibold text-text-primary">
                    {experience.company}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 meta text-text-muted">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {experience.location}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-2xl font-semibold tracking-[-0.03em] text-text-primary sm:text-3xl">
                      {experience.role}
                    </h3>
                    <span className="meta text-text-muted">
                      0{index + 1} / 0{experiences.length}
                    </span>
                  </div>

                  <p className="mt-3 max-w-2xl text-sm leading-7 text-text-secondary">
                    {experience.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {experience.achievements.map((achievement, idx) => (
                      <li
                        key={idx}
                        className="grid grid-cols-[28px_minmax(0,1fr)] gap-2 text-sm leading-6 text-text-secondary"
                      >
                        <span className="meta pt-0.5 text-text-muted">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
