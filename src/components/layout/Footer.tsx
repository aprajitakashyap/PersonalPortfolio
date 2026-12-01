import Link from "next/link";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { SocialLinks } from "@/components/common/SocialLinks";
import { CatDoodle, FlowerMark, Waveform } from "@/components/common/Motifs";
import { Container } from "@/components/common/Container";
import { navigationConfig, siteConfig } from "@/config";
import { personalInfo } from "@/data/personal";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 bg-secondary/25">
      <Container>
        <div className="grid gap-10 py-14 md:grid-cols-[1.4fr_0.8fr_1fr] md:gap-12">
          {/* Brand */}
          <div>
            <Link
              href="#home"
              className="group inline-flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/70 bg-card/80 text-accent-primary shadow-sm transition-colors duration-200 ease-out group-hover:border-accent-primary/40">
                <FlowerMark className="h-5 w-5" />
              </span>
              <span className="text-left">
                <span className="block font-geist text-sm font-semibold text-text-primary">
                  {siteConfig.author}
                </span>
                <span className="block font-geist text-xs text-text-muted">
                  Software Engineer &amp; Full-Stack Developer
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-text-secondary">
              {siteConfig.description}.
            </p>

            <SocialLinks
              className="mt-6"
              linkClassName="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-text-muted hover:text-accent-primary"
            />
          </div>

          {/* Explore */}
          <nav aria-label="Footer navigation">
            <h2 className="font-geist text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navigationConfig.mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-geist text-sm text-text-secondary transition-colors hover:text-accent-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Get in touch */}
          <div>
            <h2 className="font-geist text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
              Get in touch
            </h2>
            <a
              href={`mailto:${personalInfo.email}`}
              className="mt-4 flex items-center gap-2 font-geist text-sm text-text-secondary transition-colors hover:text-accent-primary"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              {personalInfo.email}
            </a>
            <p className="mt-3 flex items-center gap-2 font-geist text-sm text-text-secondary">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              {personalInfo.location}
            </p>
            {personalInfo.availability ? (
              <p className="mt-3 flex items-center gap-2 font-geist text-sm text-text-secondary">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-accent-primary"
                  aria-hidden="true"
                />
                {personalInfo.availability}
              </p>
            ) : null}

            <a
              href="#home"
              className="group mt-6 flex w-fit items-center gap-2 font-geist text-sm font-medium text-text-primary transition-colors hover:text-accent-primary"
            >
              Back to top
              <ArrowUp
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-border/60 py-6 font-geist text-xs text-text-muted sm:flex-row">
          <p className="inline-flex items-center gap-2">
            <CatDoodle className="h-4 w-4 text-accent-primary/60" />
            &copy; {currentYear} {siteConfig.author}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-2">
            <Waveform className="h-3.5 w-6 text-accent-secondary/60" />
            Built with Next.js · Deployed on Cloudflare
          </p>
        </div>
      </Container>
    </footer>
  );
}
