import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  label?: string;
  index?: string;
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
  index,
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
    <div
      className={cn(
        "grid gap-6 border-t border-border/70 pt-5 md:grid-cols-[180px_minmax(0,1fr)] md:gap-10",
        className
      )}
      {...props}
    >
      <p
        className={cn(
          "meta flex items-baseline gap-2 text-text-muted",
          labelClassName
        )}
      >
        {index ? <span className="text-accent-primary">{index}</span> : null}
        {label ? <span>{label}</span> : null}
      </p>
      <div>
        <TitleTag
          className={cn(
            "display-tight text-balance text-4xl font-semibold text-text-primary sm:text-5xl lg:text-[3.4rem]",
            titleClassName
          )}
        >
          {title}
        </TitleTag>
        {description ? (
          <p
            className={cn(
              "mt-5 max-w-2xl text-[15px] leading-7 text-text-secondary",
              descriptionClassName
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
