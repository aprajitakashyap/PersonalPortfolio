"use client";

import { ArrowUpRight, Mail, MapPin, X } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/Container";
import { SocialLinks } from "@/components/common/SocialLinks";
import { personalInfo } from "@/data/personal";
import type { NavItem } from "@/config/navigation";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  activeSection: string;
  isOpen: boolean;
  navItems: NavItem[];
  onClose: () => void;
  onNavigate: (href: string) => void;
  resumeUrl: string;
  resumeLabel: string;
};

export function MobileMenu({
  activeSection,
  isOpen,
  navItems,
  onClose,
  onNavigate,
  resumeUrl,
  resumeLabel,
}: MobileMenuProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      id="mobile-menu"
      className="fixed inset-0 z-50 overflow-y-auto bg-background/95 backdrop-blur-xl lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <Container className="flex min-h-full flex-col py-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold tracking-[-0.02em] text-text-primary">
              {personalInfo.name}
            </p>
            <p className="mt-1 meta text-text-muted">
              Navigation
            </p>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-10 w-10 rounded-sm text-text-primary"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X aria-hidden="true" />
          </Button>
        </div>

        <nav aria-label="Mobile primary navigation" className="mt-10 flex-1">
          <ul className="border-t border-border/60">
            {navItems.map((item) => {
              const isActive = activeSection === item.href;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "group flex items-center justify-between gap-4 border-b border-border/60 py-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary",
                      isActive ? "text-text-primary" : "text-text-secondary"
                    )}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      onNavigate(item.href);
                    }}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="text-3xl font-semibold tracking-[-0.03em] leading-none">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-accent-primary/40 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-primary"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-8 space-y-4">
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-2 font-geist text-sm text-text-secondary transition-colors hover:text-accent-primary"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {personalInfo.email}
          </a>
          <p className="flex items-center gap-2 font-geist text-sm text-text-secondary">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            {personalInfo.location}
          </p>

          <SocialLinks
            linkClassName="text-[0.7rem] font-medium uppercase tracking-[0.14em] text-text-muted hover:text-accent-primary"
          />

          <Button asChild className="mt-2 h-11 w-full rounded-sm font-geist text-sm font-medium">
            <Link href={resumeUrl}>{resumeLabel}</Link>
          </Button>
        </div>
      </Container>
    </div>
  );
}
