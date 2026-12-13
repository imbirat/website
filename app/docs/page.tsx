import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guides } from "@/content/docs";
import { docPath } from "@/lib/docs";
import { createMetadata, jsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { Container } from "@/components/ui/section";

export const metadata: Metadata = createMetadata({
  title: "Documentation — Flux Code",
  description:
    "Guides to installing Flux Code, connecting your AI provider, choosing permission modes and working with the agent.",
  path: "/docs",
});

const sectionLink =
  "group flex min-h-11 items-center justify-between gap-3 py-1.5 text-sm text-secondary transition-colors duration-200 hover:text-foreground";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Flux Code Documentation",
  description:
    "Guides to installing Flux Code, connecting your AI provider, choosing permission modes and working with the agent.",
  url: absoluteUrl("/docs"),
  hasPart: guides.map((guide) => ({
    "@type": "TechArticle",
    headline: guide.title,
    description: guide.description,
    url: absoluteUrl(docPath(guide.slug)),
  })),
};

export default function DocsPage() {
  return (
    <Container className="py-14 sm:py-20 lg:py-24">
      <PageHeader
        eyebrow="Documentation"
        title="Learn Flux Code."
        description="Short guides, from the installer to the workflow that keeps long sessions under control."
      />

      <div className="mt-12 grid gap-6 sm:mt-16 md:grid-cols-2">
        {guides.map((guide, index) => (
          <article key={guide.slug} className="flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-8">
            <p className="font-mono text-xs text-secondary">{String(index + 1).padStart(2, "0")}</p>
            <h2 className="mt-3 text-xl font-semibold tracking-[-0.02em]">
              <Link href={docPath(guide.slug)} className="transition-opacity duration-200 hover:opacity-70">
                {guide.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">{guide.description}</p>
            <ol className="mt-5 space-y-0.5 border-t border-border pt-3">
              {guide.sections.map((section) => (
                <li key={section.id}>
                  <Link href={docPath(guide.slug, section.id)} className={sectionLink}>
                    {section.title}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-3 sm:mt-16">
        <ButtonLink href="/download">Download Flux Code</ButtonLink>
        <ButtonLink href="/#faq" variant="secondary">
          Frequently asked questions
        </ButtonLink>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
    </Container>
  );
}
