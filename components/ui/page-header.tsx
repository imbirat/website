import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  /** Small mono label above the title, e.g. "Changelog". */
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  /** Unique id so a landmark can be labelled by the title. */
  id?: string;
  className?: string;
  /** Actions shown under the description. */
  children?: ReactNode;
};

/** Title block shared by the single-purpose pages (download, changelog, legal). */
export function PageHeader({ eyebrow, title, description, id, className, children }: PageHeaderProps) {
  return (
    <header className={cn("max-w-3xl", className)}>
      {eyebrow ? <p className="animate-rise font-mono text-xs uppercase tracking-[0.2em] text-secondary">{eyebrow}</p> : null}
      <h1
        id={id}
        className="animate-rise mt-4 text-balance text-[clamp(2.25rem,5.5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.04em]"
        style={{ animationDelay: "80ms" }}
      >
        {title}
      </h1>
      {description ? (
        <p className="animate-rise mt-6 text-pretty text-base leading-relaxed text-secondary sm:text-lg" style={{ animationDelay: "160ms" }}>
          {description}
        </p>
      ) : null}
      {children}
    </header>
  );
}
