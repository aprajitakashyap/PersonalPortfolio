import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { SectionHeading } from "@/components/common/SectionHeading";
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
    label: "Tools",
    items: techStack.filter((tech) =>
      ["Tools", "AI Tools", "Cloud"].includes(tech.category)
    ),
  },
];

export function About() {
  return (
    <Section
      id="about"
      className="relative overflow-hidden border-b border-border/70 bg-background-secondary/40"
    >
      <Container>
        <SectionHeading
          index="02"
          label="About"
          title="The path from schema to screen."
          description={personalInfo.intro[1]}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="max-w-xl text-base leading-7 text-text-secondary">
              I care about the whole path — from data models and API contracts
              to the small interface details that make a product feel considered.
            </p>

            <a
              href="#projects"
              className="group mt-8 inline-flex items-center gap-2 border-b border-accent-primary/40 pb-1 meta text-text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
            >
              See the systems
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>

            <dl className="mt-10 grid gap-px border-t border-border/70 sm:grid-cols-3">
              <div className="border-b border-border/70 py-4 sm:border-b-0 sm:pr-5">
                <dt className="meta text-text-muted">Currently</dt>
                <dd className="mt-2 text-sm font-medium leading-6 text-text-primary">
                  B.Tech CSE · UPES Dehradun
                </dd>
              </div>
              <div className="border-b border-border/70 py-4 sm:border-b-0 sm:border-l sm:px-5">
                <dt className="meta text-text-muted">Record</dt>
                <dd className="mt-2 text-sm font-medium leading-6 text-text-primary">
                  CGPA 8.63 / 10
                </dd>
              </div>
              <div className="py-4 sm:border-l sm:border-border/70 sm:pl-5">
                <dt className="meta text-text-muted">Based in</dt>
                <dd className="mt-2 text-sm font-medium leading-6 text-text-primary">
                  {personalInfo.location}
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <p className="meta text-accent-primary">Toolkit</p>
            <dl className="mt-4 border-t border-border/70">
              {toolkit.map((group) => (
                <div
                  key={group.label}
                  className="grid gap-2 border-b border-border/70 py-3 sm:grid-cols-[92px_minmax(0,1fr)] sm:gap-4"
                >
                  <dt className="meta text-text-muted">{group.label}</dt>
                  <dd className="text-sm leading-6 text-text-secondary">
                    {group.items.map((item) => item.name).join(" · ")}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </Section>
  );
}
