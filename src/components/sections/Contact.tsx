"use client";

import { useState } from "react";
import { Check, Copy, MapPin } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { SocialLinks } from "@/components/common/SocialLinks";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/data/personal";

const fieldClass =
  "w-full border-0 border-b border-[#395246] bg-transparent px-0 py-3 text-sm font-medium text-[#E6EAE3] placeholder:text-[#8FA197] transition-colors focus:border-[#F07A45] focus:outline-none focus:ring-0";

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
      className="relative overflow-hidden border-b border-[#395246] bg-[#1C332A] text-[#E6EAE3]"
    >
      <Container>
        <div className="grid gap-6 border-t border-[#395246] pt-5 md:grid-cols-[180px_minmax(0,1fr)] md:gap-10">
          <p className="meta flex items-baseline gap-2 text-[#F07A45]">
            <span>06</span>
            <span className="text-[#A9B8AE]">Contact</span>
          </p>
          <div>
            <h2 className="display-tight text-4xl font-semibold text-[#E6EAE3] sm:text-5xl lg:text-[3.4rem]">
              Send the brief.
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] leading-7 text-[#A9B8AE]">
              A product, an API, or a role — the form opens your email app with
              the details already filled in.
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-12 pb-4 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <p className="meta text-[#8FA197]">Direct</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="border-b border-[#F07A45]/50 pb-1 text-lg font-semibold tracking-[-0.02em] text-[#E6EAE3] transition-colors hover:border-[#F07A45] sm:text-2xl"
              >
                {personalInfo.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? "Email copied" : "Copy email address"}
                className="flex h-8 w-8 items-center justify-center border border-[#395246] text-[#E6EAE3] transition-colors hover:border-[#F07A45] hover:text-[#F07A45] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F07A45]"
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

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 meta text-[#A9B8AE]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {personalInfo.location}
              </span>
              {personalInfo.availability ? (
                <span className="inline-flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#F07A45]"
                    aria-hidden="true"
                  />
                  {personalInfo.availability}
                </span>
              ) : null}
            </div>

            <div className="mt-8 border-t border-[#395246] pt-5">
              <SocialLinks linkClassName="meta text-[#A9B8AE] hover:text-[#F07A45]" />
            </div>

            <p className="mt-10 max-w-sm text-sm leading-6 text-[#8FA197]">
              If the form does not open, write to the address above.
            </p>
          </div>

          <div className="border-t border-[#395246] pt-5">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-lg font-semibold text-[#E6EAE3]">
                Send a message
              </h3>
              <span className="meta text-[#8FA197]">03 fields</span>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block meta text-[#8FA197]"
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
                  className="mb-1.5 block meta text-[#8FA197]"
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
                  className="mb-1.5 block meta text-[#8FA197]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  maxLength={5000}
                  placeholder="What are you building?"
                  className={`${fieldClass} resize-none`}
                  required
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="group h-11 w-full rounded-sm bg-[#E3642A] px-8 font-geist text-sm font-semibold text-[#101815] hover:bg-[#F07A45]"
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
