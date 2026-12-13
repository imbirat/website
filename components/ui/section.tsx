import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10", className)}>{children}</div>;
}

type SectionProps = {
  id?: string;
  className?: string;
  /** Accessible name when the section has no visible heading. */
  label?: string;
  children: ReactNode;
};

export function Section({ id, className, label, children }: SectionProps) {
  return (
    <section id={id} aria-label={label} className={cn("py-20 sm:py-28 lg:py-32", className)}>
      <Container>{children}</Container>
    </section>
  );
}

type SectionHeadingProps = {
  /** Small mono label above the title, e.g. "Features". */
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "center" | "left";
  /** Unique id so other elements can reference the heading. */
  id?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "center", id, className }: SectionHeadingProps) {
  return (
    <Reveal className={cn("mb-12 max-w-3xl sm:mb-16", align === "center" ? "mx-auto text-center" : "text-left", className)}>
      {eyebrow ? <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-secondary">{eyebrow}</p> : null}
      <h2
        id={id}
        className="text-balance text-[clamp(1.875rem,4.2vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-pretty text-base leading-relaxed text-secondary sm:text-lg">{description}</p>
      ) : null}
    </Reveal>
  );
}
