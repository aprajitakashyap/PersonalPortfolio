import Link from "next/link";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { SocialLinks } from "@/components/common/SocialLinks";
import { Container } from "@/components/common/Container";
import { navigationConfig, siteConfig } from "@/config";
import { personalInfo } from "@/data/personal";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#2A3B33] bg-[#101815] text-[#E6EAE3]">
      <Container>
        <div className="grid gap-10 py-12 md:grid-cols-[1.4fr_0.8fr_1fr] md:gap-12">
          <div>
            <Link
              href="#home"
              className="group inline-flex items-center gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F07A45]"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center border border-[#395246] text-[0.7rem] font-semibold tracking-[0.08em] text-[#F07A45] transition-colors group-hover:border-[#F07A45]">
                AK
              </span>
              <span className="text-left">
                <span className="block text-sm font-semibold text-[#E6EAE3]">
                  {siteConfig.author}
                </span>
                <span className="block meta text-[#8FA197]">
                  Software Engineer
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-[#A9B8AE]">
              {siteConfig.description}.
            </p>

            <SocialLinks
              className="mt-6"
              linkClassName="meta text-[#8FA197] hover:text-[#F07A45]"
            />
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="meta text-[#8FA197]">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {navigationConfig.mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#A9B8AE] transition-colors hover:text-[#F07A45]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="meta text-[#8FA197]">Get in touch</h2>
            <a
              href={`mailto:${personalInfo.email}`}
              className="mt-4 flex items-center gap-2 text-sm text-[#A9B8AE] transition-colors hover:text-[#F07A45]"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              {personalInfo.email}
            </a>
            <p className="mt-3 flex items-center gap-2 text-sm text-[#A9B8AE]">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              {personalInfo.location}
            </p>
            {personalInfo.availability ? (
              <p className="mt-3 flex items-center gap-2 meta text-[#A9B8AE]">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F07A45]"
                  aria-hidden="true"
                />
                {personalInfo.availability}
              </p>
            ) : null}

            <a
              href="#home"
              className="group mt-6 flex w-fit items-center gap-2 meta text-[#E6EAE3] transition-colors hover:text-[#F07A45]"
            >
              Back to top
              <ArrowUp
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-[#2A3B33] py-5 meta text-[#8FA197] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteConfig.author}
          </p>
          <p>Next.js · Cloudflare</p>
        </div>
      </Container>
    </footer>
  );
}
