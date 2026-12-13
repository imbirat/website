import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { docPath, type DocGuide, type DocGuideSummary, type DocSearchEntry } from "@/lib/docs";
import { PageHeader } from "@/components/ui/page-header";
import { Container } from "@/components/ui/section";
import { DocsNav } from "@/components/docs/docs-nav";
import { DocsToc } from "@/components/docs/docs-toc";
import { cn } from "@/lib/utils";

type DocsShellProps = {
  guide: DocGuide;
  /** Every guide, for the sidebar tree. */
  nav: ReadonlyArray<DocGuideSummary>;
  /** Entries searched by the search dialog. */
  search: ReadonlyArray<DocSearchEntry>;
  prev: DocGuideSummary | null;
  next: DocGuideSummary | null;
  /** The guide's sections as DocSection elements. */
  children: ReactNode;
};

const pagerLink =
  "group flex flex-col justify-center gap-1.5 rounded-xl border border-border bg-card p-4 transition-colors duration-200 hover:border-[#3f3f46]";

/**
 * Layout of a guide page: navigation on the left, article in the middle and
 * the table of contents on the right. Narrow screens get a Menu / Search bar
 * and a collapsible table of contents instead.
 */
export function DocsShell({ guide, nav, search, prev, next, children }: DocsShellProps) {
  const toc = guide.sections.map(({ id, title }) => ({ id, title }));

  return (
    <Container className="py-10 sm:py-14 lg:py-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[260px_minmax(0,1fr)_200px]">
        <DocsNav guides={nav} search={search} />

        <article className="min-w-0 max-w-[40rem]">
          <nav aria-label="Breadcrumb" className="animate-rise text-xs text-secondary">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li>
                <Link href="/docs" className="transition-colors duration-200 hover:text-foreground">
                  Documentation
                </Link>
              </li>
              <li aria-hidden="true">
                /
              </li>
              <li aria-current="page" className="font-medium text-foreground">
                {guide.title}
              </li>
            </ol>
          </nav>

          <PageHeader className="mt-5" title={guide.title} description={guide.description} />

          {/* Collapsible contents until the right-hand column takes over. */}
          <details className="group mt-8 rounded-lg border border-border bg-card px-4 xl:hidden">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden">
              On this page
              <ChevronDown
                aria-hidden="true"
                className="h-4 w-4 text-secondary transition-transform duration-300 group-open:rotate-180"
              />
            </summary>
            <ol className="border-t border-border py-2">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex min-h-11 items-center py-1.5 text-sm text-secondary transition-colors duration-200 hover:text-foreground"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ol>
          </details>

          <div className="mt-10 space-y-14 sm:mt-12">{children}</div>

          <nav aria-label="Guides" className="mt-14 grid gap-3 border-t border-border pt-8 sm:grid-cols-2">
            {prev ? (
              <Link href={docPath(prev.slug)} className={pagerLink}>
                <span className="flex items-center gap-1 text-xs text-secondary">
                  <ChevronLeft
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                  />
                  Previous
                </span>
                <span className="text-sm font-medium text-foreground">{prev.title}</span>
              </Link>
            ) : (
              <span aria-hidden="true" className="hidden sm:block" />
            )}
            {next ? (
              <Link href={docPath(next.slug)} className={cn(pagerLink, "sm:text-right")}>
                <span className="flex items-center justify-end gap-1 text-xs text-secondary">
                  Next
                  <ChevronRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
                <span className="text-sm font-medium text-foreground">{next.title}</span>
              </Link>
            ) : null}
          </nav>
        </article>

        <div className="hidden xl:block">
          <DocsToc items={toc} />
        </div>
      </div>
    </Container>
  );
}
