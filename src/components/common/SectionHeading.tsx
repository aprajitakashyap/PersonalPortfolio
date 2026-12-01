import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  label?: string;
  title: string;
  description?: string;
  titleAs?: "h1" | "h2" | "h3" | "p";
  className?: string;
  labelClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
} & HTMLAttributes<HTMLDivElement>;

export function SectionHeading({
  label,
  title,
  description,
  titleAs: TitleTag = "h2",
  className,
  labelClassName,
  titleClassName,
  descriptionClassName,
  ...props
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl space-y-4", className)} {...props}>
      {label ? (
        <p
          className={cn(
            "font-geist text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-accent-primary sm:text-xs",
            labelClassName
          )}
        >
          {label}
        </p>
      ) : null}
      <TitleTag
        className={cn(
          "text-balance font-[family-name:var(--font-cormorant)] text-4xl font-bold italic leading-[1.05] tracking-[-0.02em] text-text-primary sm:text-5xl",
          titleClassName
        )}
      >
        {title}
      </TitleTag>
      {description ? (
        <p
          className={cn(
            "max-w-2xl text-base leading-7 text-text-secondary sm:text-lg",
            descriptionClassName
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
