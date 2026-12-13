import type { ReactNode } from "react";
import { Info, ShieldAlert, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

type DocSectionProps = {
  /** Anchor id; also listed in the table of contents. */
  id: string;
  title: string;
  children: ReactNode;
};

/** One numbered part of a guide. The heading is the link target of the table of contents. */
export function DocSection({ id, title, children }: DocSectionProps) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="scroll-mt-28 text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
        {title}
      </h2>
      <div className="docs-body mt-4">{children}</div>
    </section>
  );
}

type CalloutProps = {
  kind?: "note" | "caution" | "risk";
  title: string;
  children: ReactNode;
};

/** Highlighted aside. Monochrome like the rest of the site; the icon tells the kind apart. */
export function Callout({ kind = "note", title, children }: CalloutProps) {
  const Icon = kind === "risk" ? ShieldAlert : kind === "caution" ? TriangleAlert : Info;
  return (
    <aside
      aria-label={title}
      className={cn("my-6 flex gap-3 rounded-lg border border-border bg-card p-4", kind !== "note" && "border-[#3f3f46]")}
    >
      <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="min-w-0 text-sm leading-relaxed text-secondary">
        <p className="font-medium text-foreground">{title}</p>
        <div className="mt-1">{children}</div>
      </div>
    </aside>
  );
}

type Step = { title: string; body: ReactNode };

/** Numbered procedure with badges instead of list markers. */
export function Steps({ steps }: { steps: ReadonlyArray<Step> }) {
  return (
    <ol role="list" className="my-6 list-none space-y-4">
      {steps.map((step, i) => (
        <li key={step.title} className="flex gap-3.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-card font-mono text-xs text-foreground">
            <span className="sr-only">Step </span>
            {i + 1}
          </span>
          <div className="min-w-0">
            <p className="font-medium text-foreground">{step.title}</p>
            <div className="mt-1 text-sm leading-relaxed text-secondary">{step.body}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Name of a control in the app, e.g. Settings, quoted as it appears on screen. */
export function Label({ children }: { children: ReactNode }) {
  return (
    <span className="rounded border border-[#3f3f46] bg-[#151515] px-1.5 py-0.5 font-medium text-foreground text-[0.9em]">
      {children}
    </span>
  );
}

type CodeBlockProps = {
  code: string;
  /** Shown in the bar above the code, e.g. a file name. */
  file?: string;
  lang?: string;
};

/** Code sample that scrolls sideways on narrow screens instead of stretching the article. */
export function CodeBlock({ code, file, lang }: CodeBlockProps) {
  return (
    <figure className="my-6 min-w-0">
      {file ? (
        <figcaption className="flex h-9 items-center gap-2 rounded-t-lg border border-[#262626] border-b-0 bg-[#101010] px-3 font-mono text-xs text-secondary">
          {file}
          {lang ? <span className="ml-auto text-secondary">{lang}</span> : null}
        </figcaption>
      ) : null}
      <pre className={cn("overflow-x-auto border border-[#262626] bg-[#080808] p-4 font-mono text-[13px] leading-relaxed text-[#d4d4d8]", file ? "rounded-b-lg" : "rounded-lg")}>
        <code className="whitespace-pre">{code}</code>
      </pre>
    </figure>
  );
}

/** A request to type into the composer, shown as an example. Wraps like normal text. */
export function Prompt({ children }: { children: ReactNode }) {
  return (
    <p className="my-4 rounded-lg border border-border bg-card px-4 py-3 leading-relaxed text-foreground">
      <span className="mr-2 font-mono text-xs uppercase tracking-[0.14em] text-secondary">Prompt</span>
      {children}
    </p>
  );
}

/** Short list of related guides at the end of an article. */
export function RelatedLinks({ links }: { links: ReadonlyArray<{ href: string; title: string; text: string }> }) {
  return (
    <div className="mt-10 grid gap-3 sm:grid-cols-2">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="group rounded-xl border border-border bg-card p-4 transition-colors duration-200 hover:border-[#3f3f46]"
        >
          <p className="text-sm font-medium text-foreground">{link.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-secondary">{link.text}</p>
        </a>
      ))}
    </div>
  );
}
