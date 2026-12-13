import { createMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/section";
import { PageHeader } from "@/components/ui/page-header";
import type { LegalDoc } from "@/content/legal";

/** A legal text: title block followed by numbered sections in reading-width type. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <Container className="py-14 sm:py-20 lg:py-24">
      <div className="max-w-[46rem]">
        <PageHeader eyebrow="Legal" title={doc.title} description={doc.description} />
        <div className="docs-body mt-12 space-y-10 sm:mt-16">
          {doc.sections.map((section, index) => (
            <section key={section.title} aria-labelledby={`${doc.slug}-${index}`}>
              <h2
                id={`${doc.slug}-${index}`}
                className="flex items-baseline gap-3 text-lg font-semibold tracking-[-0.02em] text-foreground"
              >
                <span className="font-mono text-xs text-secondary">{String(index + 1).padStart(2, "0")}</span>
                {section.title}
              </h2>
              <div className="mt-3 space-y-3">{section.body}</div>
            </section>
          ))}
        </div>
      </div>
    </Container>
  );
}

export function legalMetadata(doc: LegalDoc) {
  return createMetadata({ title: `${doc.title} — Flux Code`, description: doc.description, path: `/${doc.slug}` });
}
