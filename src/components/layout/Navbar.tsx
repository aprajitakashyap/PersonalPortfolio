"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/Container";
import { navigationConfig, siteConfig } from "@/config";
import { personalInfo } from "@/data/personal";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

const MOBILE_BREAKPOINT = 1024;

export function Navbar() {
  const navItems = navigationConfig.mainNav;
  const [activeSection, setActiveSection] = useState("#home");
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setHasScrolled(window.scrollY > 8);

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(1, window.scrollY / maxScroll) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      const sectionIds = navItems
        .map((item) => item.href)
        .filter((href) => href.startsWith("#"))
        .map((href) => href.slice(1));

      if (window.scrollY < 100) {
        setActiveSection("#home");
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60
      ) {
        setActiveSection(navItems[navItems.length - 1].href);
        return;
      }

      let current = "#home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          if (window.scrollY + 160 >= top) {
            current = `#${id}`;
          }
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [navItems]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= MOBILE_BREAKPOINT) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobileMenuOpen]);

  const navigateToSection = (href: string) => {
    if (!href.startsWith("#")) return;

    const target = document.querySelector<HTMLElement>(href);

    if (!target) {
      setActiveSection(href);
      setIsMobileMenuOpen(false);
      return;
    }

    const headerOffset = 128;
    const targetTop =
      target.getBoundingClientRect().top + window.scrollY - headerOffset;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.history.replaceState(null, "", href);
    window.scrollTo({
      top: targetTop,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });

    setActiveSection(href);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40">
        {/* Utility rail */}
        <div className="hidden border-b border-border/60 bg-background/85 backdrop-blur md:block">
          <Container>
            <div className="flex h-8 items-center justify-between font-geist text-[0.58rem] uppercase tracking-[0.24em] text-text-muted">
              <span>Portfolio — 2026</span>
              <span className="hidden lg:inline">
                Software Engineer · Full-Stack Developer
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent-primary"
                  aria-hidden="true"
                />
                {personalInfo.availability ?? personalInfo.location}
              </span>
            </div>
          </Container>
        </div>

        {/* Masthead */}
        <div className="border-b border-border/70 bg-background/90 backdrop-blur-xl">
          <Container>
            <div
              className={cn(
                "relative flex items-center justify-between transition-[height] duration-300 ease-out",
                hasScrolled ? "h-16" : "h-20"
              )}
            >
              <Link
                href="#home"
                className="group flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                onClick={(event) => {
                  event.preventDefault();
                  navigateToSection("#home");
                }}
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--card-border)] bg-gradient-to-br from-[#FFF9F0] via-[#F7EADB] to-[#EADCC9] shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_2px_8px_rgba(168,71,39,0.2)] transition-all duration-200 ease-out group-hover:shadow-[0_4px_16px_rgba(168,71,39,0.3)] md:h-11 md:w-11">
                  <span className="bg-gradient-to-br from-[#A84727] via-[#C25A35] to-[#8C4426] bg-clip-text font-[family-name:var(--font-cormorant)] text-xl font-bold italic leading-none tracking-tight text-transparent md:text-2xl">
                    AK
                  </span>
                </span>
                <span className="hidden text-left leading-none sm:block">
                  <span className="block font-[family-name:var(--font-cormorant)] text-lg font-bold italic text-text-primary">
                    {siteConfig.author}
                  </span>
                  <span className="mt-1 block font-geist text-[0.55rem] font-medium uppercase tracking-[0.22em] text-text-muted">
                    Software Engineer
                  </span>
                </span>
              </Link>

              <nav
                aria-label="Primary navigation"
                className="hidden items-center gap-5 lg:flex xl:gap-7"
              >
                {navItems.map((item, index) => {
                  const isActive = activeSection === item.href;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "group relative flex items-baseline gap-1.5 py-2 font-geist text-[0.8rem] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                        isActive
                          ? "text-text-primary"
                          : "text-text-secondary hover:text-text-primary"
                      )}
                      aria-current={isActive ? "page" : undefined}
                      onClick={(event) => {
                        event.preventDefault();
                        navigateToSection(item.href);
                      }}
                    >
                      <span className="font-geist text-[0.55rem] tracking-[0.18em] text-accent-primary/70">
                        0{index + 1}
                      </span>
                      <span>{item.label}</span>
                      <span
                        className={cn(
                          "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-accent-primary transition-transform duration-200 ease-out",
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        )}
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2">
                <span className="hidden items-center gap-2 rounded-full border border-accent-primary/25 px-3 py-1.5 font-geist text-[0.58rem] font-medium uppercase tracking-[0.18em] text-text-secondary xl:inline-flex">
                  <span
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-primary"
                    aria-hidden="true"
                  />
                  Available
                </span>

                <Button
                  asChild
                  size="sm"
                  className="group hidden h-9 rounded-full px-4 font-geist text-xs font-medium sm:inline-flex"
                >
                  <Link href="#contact">
                    Let&apos;s talk
                    <ArrowUpRight
                      className="ml-1 h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 rounded-full text-text-primary lg:hidden"
                  aria-expanded={isMobileMenuOpen}
                  aria-controls="mobile-menu"
                  aria-label={
                    isMobileMenuOpen
                      ? "Close navigation menu"
                      : "Open navigation menu"
                  }
                  onClick={() =>
                    setIsMobileMenuOpen((previous) => !previous)
                  }
                >
                  <Menu aria-hidden="true" />
                </Button>
              </div>

              <span
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden bg-border/30"
                aria-hidden="true"
              >
                <span
                  ref={progressRef}
                  className="block h-full w-full origin-left scale-x-0 bg-accent-primary transition-transform duration-150 ease-out"
                />
              </span>
            </div>
          </Container>
        </div>
      </header>

      <MobileMenu
        activeSection={activeSection}
        isOpen={isMobileMenuOpen}
        navItems={navItems}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavigate={navigateToSection}
        resumeUrl={personalInfo.resumeUrl}
        resumeLabel={personalInfo.secondaryCtaLabel}
      />
    </>
  );
}
