import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { githubReleasesUrl } from "@/lib/site";
import { getReleases } from "@/lib/releases";
import { createMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { PageHeader } from "@/components/ui/page-header";
import { ReleaseList, ReleasesEmpty } from "@/components/changelog/release-list";

/*
 * The page follows the cache lifetime of the GitHub request in
 * lib/releases.ts: that request sets how often this route revalidates.
 */

export const metadata: Metadata = createMetadata({
  title: "Changelog — Flux Code",
  description: "Every Flux Code release with its notes, taken directly from GitHub Releases.",
  path: "/changelog",
});

export default async function ChangelogPage() {
  const { releases, failed } = await getReleases();

  return (
    <Container className="py-14 sm:py-20 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <PageHeader
          eyebrow="Changelog"
          title="Every release, in one place."
          description="Release notes come straight from GitHub Releases and are refreshed automatically, newest first."
        />
        {githubReleasesUrl ? (
          <ButtonLink href={githubReleasesUrl} target="_blank" rel="noopener noreferrer" variant="secondary" size="md">
            Releases on GitHub
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        ) : null}
      </div>
      {releases.length > 0 ? <ReleaseList releases={releases} /> : <ReleasesEmpty failed={failed} />}
    </Container>
  );
}
