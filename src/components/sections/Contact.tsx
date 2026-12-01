"use client";

import { useState } from "react";
import { Check, Copy, MapPin } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { SocialLinks } from "@/components/common/SocialLinks";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/personal";

const fieldClass =
  "w-full rounded-lg border border-border/70 bg-background/60 px-4 py-3 text-sm font-medium text-text-primary placeholder:text-text-muted transition-colors focus:border-accent-primary focus:outline-none focus:ring-1 focus:ring-accent-primary";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const clean = (value: FormDataEntryValue | null, max: number) =>
      String(value ?? "")
        .replace(/[\r\n]+/g, " ")
        .trim()
        .slice(0, max);

    const name = clean(formData.get("name"), 80);
    const email = clean(formData.get("email"), 254);
    const message = clean(formData.get("message"), 5000);

    const subject = encodeURIComponent(
      `Portfolio Contact Form - Message from ${name}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.assign(
      `mailto:${personalInfo.email}?subject=${subject}&body=${body}`
    );
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be blocked; the mailto link still works.
    }
  };

  return (
    <Section
      id="contact"
      className="relative overflow-hidden border-t border-[#8C4426] bg-[var(--accent-primary)] text-[#FFF9F0]"
    >
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-[#D98E5F]/25 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-24 h-[420px] w-[420px] rounded-full bg-[#2B1D14]/20 blur-[100px]"
        aria-hidden="true"
      />

      <Container>
        <div className="relative grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-3 font-geist text-[0.62rem] font-medium uppercase tracking-[0.24em] text-[#FFF9F0]">
              <span className="h-px w-10 bg-[#FFD9C6]/50" aria-hidden="true" />
              <span>06</span>
              <span>Contact</span>
            </div>

            <h2 className="mt-6 font-[family-name:var(--font-cormorant)] text-5xl font-bold italic leading-[0.96] tracking-[-0.02em] text-[#FFF9F0] sm:text-6xl lg:text-7xl">
              Let&apos;s build
              <span className="block text-[#FFD9C6]">something worth using.</span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-7 text-[#FBE7DC]">
              Whether it&apos;s a scalable product, a tricky API, or simply a
              good conversation about engineering — I&apos;d love to hear from
              you.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="border-b border-[#FFD9C6]/40 pb-0.5 font-[family-name:var(--font-cormorant)] text-2xl font-semibold italic text-[#FFF9F0] transition-colors hover:border-[#FFF9F0]"
              >
                {personalInfo.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? "Email copied" : "Copy email address"}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#FFD9C6]/40 text-[#FFF9F0] transition-colors hover:bg-[#FFF9F0]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF9F0]"
              >
                {copied ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? "Email copied to clipboard" : ""}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-geist text-xs uppercase tracking-[0.16em] text-[#FBE7DC]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {personalInfo.location}
              </span>
              {personalInfo.availability ? (
                <span className="inline-flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#FFD9C6]"
                    aria-hidden="true"
                  />
                  {personalInfo.availability}
                </span>
              ) : null}
            </div>

            <div className="mt-8 border-t border-[#FFD9C6]/25 pt-5">
              <SocialLinks linkClassName="text-[0.7rem] font-medium uppercase tracking-[0.16em] text-[#FBE7DC] hover:text-[#FFF9F0]" />
            </div>
          </div>

          <div className="rounded-2xl bg-[#FFF9F0] p-6 text-text-primary shadow-[0_24px_70px_rgba(43,29,20,0.3)] sm:p-8">
            <h3 className="font-geist text-lg font-semibold text-text-primary">
              Send a message
            </h3>
            <p className="mt-1 text-sm leading-6 text-text-muted">
              This opens your email app with the details pre-filled.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block font-geist text-[0.66rem] font-medium uppercase tracking-[0.16em] text-text-muted"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  maxLength={80}
                  className={fieldClass}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block font-geist text-[0.66rem] font-medium uppercase tracking-[0.16em] text-text-muted"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  maxLength={254}
                  className={fieldClass}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block font-geist text-[0.66rem] font-medium uppercase tracking-[0.16em] text-text-muted"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  maxLength={5000}
                  placeholder="I'd love to hear about your project or how we can collaborate..."
                  className={`${fieldClass} resize-none`}
                  required
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="group h-11 w-full rounded-full px-8 font-geist text-sm font-medium"
              >
                <span>Send message</span>
                <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}
