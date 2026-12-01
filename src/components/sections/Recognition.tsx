import { BookOpen, GraduationCap } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
import { achievements } from "@/data/achievements";

const publication = achievements[0];
const education = achievements[1];

export function RecognitionSection() {
  return (
    <Section id="recognition" className="border-b border-border/70">
      <Container>
        <SectionHeading
          index="05"
          label="Recognition"
          title="The paper and the record."
          description="A Springer chapter on IoT and UAV integration in smart cities, and the academic record behind the engineering work."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
          <div className="border-t border-border/70 pt-5">
            <p className="meta text-text-muted">Academic record</p>
            <p className="mt-4 font-display text-[6.5rem] font-semibold leading-[0.85] tracking-[-0.06em] text-text-primary sm:text-[8rem]">
              8.63
            </p>
            <p className="mt-3 meta text-accent-primary">CGPA / 10</p>

            <div className="mt-8 border-t border-border/70 pt-4">
              <p className="text-sm font-semibold leading-6 text-text-primary">
                B.Tech Computer Science &amp; Engineering
              </p>
              <p className="mt-1 meta text-text-muted">
                UPES Dehradun · Aug 2023 — Present
              </p>
            </div>
          </div>

          <div>
            <article className="border-t border-border/70 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="inline-flex items-center gap-2 meta text-accent-primary">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Springer publication · 2024
                </p>
                <span className="meta text-text-muted">01 / 02</span>
              </div>
              <h3 className="display-tight mt-4 text-2xl font-semibold text-text-primary sm:text-3xl">
                Navigating the Urban Landscape: IoT &amp; UAV Integration in
                Smart Cities
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-text-secondary">
                {publication.description}
              </p>
            </article>

            <article className="mt-8 border-t border-border/70 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="inline-flex items-center gap-2 meta text-accent-primary">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  Education · 2023 — Present
                </p>
                <span className="meta text-text-muted">02 / 02</span>
              </div>
              <h3 className="display-tight mt-4 text-2xl font-semibold text-text-primary sm:text-3xl">
                B.Tech Computer Science &amp; Engineering (Full Stack)
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-text-secondary">
                {education.description}
              </p>
            </article>
          </div>
        </div>
      </Container>
    </Section>
  );
}
