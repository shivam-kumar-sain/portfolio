import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <Reveal>
      <div
        className={cn(
          "grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-end lg:gap-14",
          className,
        )}
      >
        <div>
          <p className="eyebrow">
            <span>{eyebrow}</span>
            <span className="eyebrow-index">/ {index}</span>
          </p>
          <h2
            className={cn(
              "mt-5 max-w-[46rem] text-balance font-display text-[2.15rem] font-medium leading-[1.04] tracking-[-0.035em] text-cream sm:text-5xl lg:text-[3.4rem]",
              titleClassName,
            )}
          >
            {title}
          </h2>
        </div>
        {description ? (
          <p className="max-w-md text-[0.9rem] leading-7 text-muted lg:justify-self-end lg:pb-1">
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
