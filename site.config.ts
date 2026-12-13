/**
 * Central configuration for the Flux Code website.
 *
 * Every value that depends on the owner's accounts lives here. Nothing in the
 * rest of the codebase hardcodes repository names, URLs or contact details —
 * edit this file instead.
 *
 * Required before launch (see DECISIONS.md):
 *   - github.owner / github.repo   — the public releases repository
 *   - legal.ownerName / contactEmail / governingLaw — for the legal pages
 */

const env = process.env;

/** Vercel's VERCEL_PROJECT_PRODUCTION_URL is a host name, not a full URL. */
function normaliseSiteUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "http://localhost:3000";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export const siteConfig = {
  name: "Flux Code",
  tagline: "An AI coding agent built for your desktop.",

  /** Used by every page description and the Open Graph tags. */
  description:
    "Flux Code brings powerful AI coding agents directly to your desktop. Build projects, edit files, run commands, and turn ideas into working software with the AI provider you choose.",

  /**
   * Public URL of the deployed site, used for canonical links, the sitemap and
   * social metadata. NEXT_PUBLIC_SITE_URL wins, then the URL Vercel injects
   * automatically (VERCEL_PROJECT_PRODUCTION_URL).
   */
  url: normaliseSiteUrl(
    env.NEXT_PUBLIC_SITE_URL ?? env.VERCEL_PROJECT_PRODUCTION_URL ?? "http://localhost:3000",
  ),

  github: {
    /** User or organisation that owns the releases repository. */
    owner: env.NEXT_PUBLIC_GITHUB_OWNER ?? "",
    /** Repository name that publishes Flux Code releases. */
    repo: env.NEXT_PUBLIC_GITHUB_REPO ?? "",
  },

  download: {
    /** Master switch for every download action on the site. */
    available: false,
    /**
     * Direct installer URL. Leave empty to derive the GitHub "latest release"
     * asset URL from owner, repo and assetFileName.
     */
    url: "",
    /** File name of the installer asset uploaded to each GitHub release. */
    assetFileName: "Installer.exe",
    /** Latest released version shown next to download buttons, e.g. "0.1.0". */
    version: "",
  },

  platform: {
    /** Human-readable line shown under download buttons. */
    label: "Windows 10 & 11 · 64-bit",
    /** Short line used in structured data and list bullets. */
    requirement: "Windows 10/11 · 64-bit",
  },

  releases: {
    /** Number of releases fetched for the changelog. */
    perPage: 20,
    /** Seconds the changelog data stays cached before revalidation. */
    revalidateSeconds: 3600,
  },

  product: {
    /**
     * Whether the released application includes analytics or telemetry.
     * Drives the privacy copy on the website. Keep it in sync with the app.
     */
    telemetry: false,
  },

  legal: {
    /** Person or entity behind Flux Code, e.g. "Jane Doe" or "Acme GmbH". */
    ownerName: "",
    /** Address for privacy and terms questions. */
    contactEmail: "",
    /** Jurisdiction governing the Terms, e.g. "the State of Delaware, USA". */
    governingLaw: "",
    /** Date the legal texts were last updated (YYYY-MM-DD). */
    lastUpdated: "2026-12-13",
  },
} as const;

/** Repository path in owner/repository form, or an empty string until configured. */
export function getRepoPath(): string {
  const { owner, repo } = siteConfig.github;
  return owner && repo ? `${owner}/${repo}` : "";
}

/** Public GitHub repository URL, or an empty string until configured. */
export function getRepoUrl(): string {
  const path = getRepoPath();
  return path ? `https://github.com/${path}` : "";
}

/** True only when downloads are enabled and a valid source can be resolved. */
export const isDownloadLive = Boolean(
  siteConfig.download.available && (siteConfig.download.url || getRepoPath()),
);

export default siteConfig;
