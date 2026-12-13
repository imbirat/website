import { ChevronDown, ExternalLink, ScrollText, TriangleAlert } from "lucide-react";
import { githubReleasesUrl } from "@/lib/site";
import { formatReleaseDate, type Release } from "@/lib/releases";
import { ButtonLink } from "@/components/ui/button";
import { ReleaseNotes } from "@/components/changelog/release-notes";
import { cn } from "@/lib/utils";

const badge =
  "rounded border border-border bg-card px-1.5 py-0.5 font-sans text-[10.5px] font-medium uppercase tracking-[0.12em] text-secondary";

/** Newest release first: tag and date on the left, title and expandable notes on the right. */
export function ReleaseList({ releases }: { releases: ReadonlyArray<Release> }) {
  // As on GitHub, "latest" skips pre-releases.
  const latestUrl = releases.find((release) => !release.prerelease)?.url;

  return (
    <ol className="mt-12 border-t border-border sm:mt-16">
      {releases.map((release, i) => {
        const date = release.publishedAt ? formatReleaseDate(release.publishedAt) : null;
        const headingId = `release-${i}`;
        // A release without a title is named by its tag; it is then shown once, as the heading.
        const titled = release.name !== release.tag;
        const badges = (
          <>
            {release.url === latestUrl ? <span className={badge}>Latest</span> : null}
            {release.prerelease ? <span className={badge}>Pre-release</span> : null}
          </>
        );
        const tagClass = "mt-2 flex flex-wrap items-center gap-2 font-mono text-base text-foreground";
        return (
          <li key={release.url}>
            <article aria-labelledby={headingId} className="grid grid-cols-1 gap-x-10 gap-y-4 border-b border-border py-8 lg:grid-cols-12 lg:py-10">
              <div className="min-w-0 lg:col-span-4">
                {release.publishedAt ? (
                  <time dateTime={release.publishedAt} className="block font-mono text-xs uppercase tracking-[0.16em] text-secondary">
                    {date}
                  </time>
                ) : (
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-secondary">Not published</p>
                )}
                {titled ? (
                  <p className={tagClass}>
                    {release.tag}
                    {badges}
                  </p>
                ) : (
                  <h2 id={headingId} className={tagClass}>
                    {release.tag}
                    {badges}
                  </h2>
                )}
              </div>
              <div className="min-w-0 lg:col-span-8">
                {titled ? (
                  <h2 id={headingId} className="text-xl font-semibold tracking-[-0.02em]">
                    {release.name}
                  </h2>
                ) : null}
                {release.notes.trim() ? (
                  <details open={i === 0} className="group mt-3">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden">
                      <ChevronDown
                        aria-hidden="true"
                        className={cn("h-4 w-4 text-secondary transition-transform duration-300 group-open:rotate-180")}
                      />
                      Release notes
                    </summary>
                    <div className="mt-3 border-l border-border pl-5">
                      <ReleaseNotes markdown={release.notes} />
                    </div>
                  </details>
                ) : (
                  <p className="mt-3 text-sm text-secondary">This release was published without notes.</p>
                )}
                <a
                  href={release.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-foreground transition-opacity duration-200 hover:opacity-70"
                >
                  View this release on GitHub
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}

/** What the page shows when there is no list: either GitHub failed, or nothing has shipped. */
export function ReleasesEmpty({ failed }: { failed: boolean }) {
  return (
    <div className="mt-12 rounded-2xl border border-border bg-surface px-6 py-12 text-center sm:mt-16 sm:px-12">
      <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card">
        {failed ? <TriangleAlert className="h-5 w-5" aria-hidden="true" /> : <ScrollText className="h-5 w-5" aria-hidden="true" />}
      </span>
      <h2 className="mt-5 text-xl font-semibold tracking-[-0.02em]">
        {failed ? "Release notes are unavailable right now" : "No releases yet"}
      </h2>
      <p className="mx-auto mt-3 max-w-[34rem] text-sm leading-relaxed text-secondary">
        {failed
          ? "GitHub did not answer, so the release list could not be refreshed. Nothing is shown in its place; please try again later."
          : "Flux Code has not published a release so far. Each release will be listed here with its notes as soon as it ships."}
      </p>
      {githubReleasesUrl ? (
        <ButtonLink href={githubReleasesUrl} target="_blank" rel="noopener noreferrer" variant="secondary" size="md" className="mt-6">
          Open GitHub Releases
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </ButtonLink>
      ) : null}
    </div>
  );
}
