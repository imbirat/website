import siteConfig from "@/site.config";
import { releasesApiUrl } from "@/lib/site";

export type Release = {
  /** Git tag of the release, e.g. "v0.1.0". Shown as the version. */
  tag: string;
  /** Release title; falls back to the tag when the release has none. */
  name: string;
  /** ISO date of publication, or null for an unpublished draft. */
  publishedAt: string | null;
  /** Address of the release page on GitHub. */
  url: string;
  /** Release notes as Markdown. */
  notes: string;
  prerelease: boolean;
};

export type ReleasesResult = {
  releases: ReadonlyArray<Release>;
  /** True when the repository is configured but the API could not be read. */
  failed: boolean;
};

/**
 * How soon to look again after a failed read, e.g. when GitHub is
 * unreachable during a build. A route is revalidated on the shortest interval
 * among its requests, so the extra request on failure only serves to shorten
 * it: the page does not show a stale error for the whole schedule.
 */
const RETRY_SECONDS = 60;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** Keeps only entries that really look like GitHub release objects. */
function toRelease(value: unknown): Release | null {
  if (!isRecord(value) || typeof value.tag_name !== "string") return null;
  const htmlUrl = typeof value.html_url === "string" ? value.html_url : null;
  if (!htmlUrl) return null;
  return {
    tag: value.tag_name,
    name: typeof value.name === "string" && value.name.trim() ? value.name.trim() : value.tag_name,
    publishedAt: typeof value.published_at === "string" ? value.published_at : null,
    url: htmlUrl,
    notes: typeof value.body === "string" ? value.body : "",
    prerelease: value.prerelease === true,
  };
}

/**
 * Reads the real release history from the GitHub API on the server.
 *
 * The response is cached and refreshed by Next.js on a timer, so visitors
 * never wait on GitHub and the API is not hit on every request. When the
 * repository is not configured, or GitHub cannot be reached, the result is
 * empty and the page says so: nothing here invents a release.
 */
export async function getReleases(): Promise<ReleasesResult> {
  if (!releasesApiUrl) return { releases: [], failed: false };
  const url = releasesApiUrl;

  const headers: Record<string, string> = {};
  // Optional: a token raises the API rate limit. It never reaches the browser.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  const read = (revalidate: number) => fetch(url, { headers, next: { revalidate } });
  const failed = async (): Promise<ReleasesResult> => {
    try {
      await read(RETRY_SECONDS);
    } catch {
      // The result of this request is irrelevant, only its cache lifetime is.
    }
    return { releases: [], failed: true };
  };

  try {
    const response = await read(siteConfig.releases.revalidateSeconds);
    if (!response.ok) return failed();

    const data: unknown = await response.json();
    if (!Array.isArray(data)) return failed();

    const releases = data
      .map(toRelease)
      .filter((release): release is Release => release !== null)
      .sort((a, b) => Date.parse(b.publishedAt ?? "") - Date.parse(a.publishedAt ?? ""));
    return { releases, failed: false };
  } catch {
    return failed();
  }
}

/** "December 13, 2026": one deterministic format, independent of the server locale. */
export function formatReleaseDate(iso: string): string | null {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });
}
