import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { docPath } from "@/lib/docs";
import { createMetadata, jsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { docNavGuides, docSearchIndex, findGuide, guideNeighbours, guides } from "@/content/docs";
import { DocSection } from "@/components/docs/kit";
import { DocsShell } from "@/components/docs/docs-shell";

// Every guide is built statically; anything else is a 404.
export const dynamicParams = false;

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams(): { slug: string }[] {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) return {};
  return createMetadata({
    title: `${guide.title} — Flux Code Documentation`,
    description: guide.description,
    path: docPath(guide.slug),
  });
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = findGuide(slug);
  if (!guide) notFound();
  const { prev, next } = guideNeighbours(slug);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: `${guide.title} — Flux Code Documentation`,
      description: guide.description,
      mainEntityOfPage: absoluteUrl(docPath(guide.slug)),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Documentation", item: absoluteUrl("/docs") },
        { "@type": "ListItem", position: 3, name: guide.title, item: absoluteUrl(docPath(guide.slug)) },
      ],
    },
  ];

  return (
    <>
      <DocsShell guide={guide} nav={docNavGuides} search={docSearchIndex} prev={prev} next={next}>
        {guide.sections.map((section) => (
          <DocSection key={section.id} id={section.id} title={section.title}>
            {section.body}
          </DocSection>
        ))}
      </DocsShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
    </>
  );
}
