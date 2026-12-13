import siteConfig from "@/site.config";

/** Normalised site URL without a trailing slash. */
export const siteUrl = siteConfig.url.replace(/\/+$/, "");

/** Absolute URL for a path on this site. */
export function absoluteUrl(path = "/"): string {
  return `${siteUrl}${path}`;
}

const { owner, repo } = siteConfig.github;

/** True once both the GitHub owner and repository are configured. */
export const hasRepository = Boolean(owner && repo);

/** URL of the GitHub repository, or null when it is not configured yet. */
export const githubRepoUrl: string | null = hasRepository ? `https://github.com/${owner}/${repo}` : null;

/** URL of the GitHub releases overview, or null when not configured. */
export const githubReleasesUrl: string | null =
  githubRepoUrl ? `${githubRepoUrl}/releases` : null;

function deriveDownloadUrl(): string | null {
  const { url, assetFileName } = siteConfig.download;
  if (url) return url;
  if (!hasRepository) return null;
  return `https://github.com/${owner}/${repo}/releases/latest/download/${encodeURIComponent(assetFileName)}`;
}

/**
 * Installer URL, or null when there is nothing to download yet.
 * A download is only offered when the master switch is on AND a URL can be
 * resolved, so the site never emits a broken link.
 */
export const downloadUrl: string | null = siteConfig.download.available ? deriveDownloadUrl() : null;

/** Version label to show, or null when no version has been published. */
export const currentVersion: string | null = siteConfig.download.version || null;

/** GitHub Releases API endpoint, or null when the repository is not configured. */
export const releasesApiUrl: string | null =
  hasRepository
    ? `https://api.github.com/repos/${owner}/${repo}/releases?per_page=${siteConfig.releases.perPage}`
    : null;
