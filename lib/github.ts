import "server-only";

import { getRepoPath, isDownloadLive } from "@/site.config";
import { renderReleaseNotes } from "@/lib/markdown";

type GithubRelease = {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  published_at: string | null;
  created_at: string;
  html_url: string;
  draft: boolean;
  prerelease: boolean;
};

type GithubCommit = {
  sha: string;
  html_url: string;
  author: { login: string } | null;
  commit: {
    message: string;
    author: { name: string; date: string } | null;
    committer: { name: string; date: string } | null;
  };
};

export type ChangelogEntry = {
  id: string;
  kind: "release" | "commit";
  version: string;
  title: string;
  date: string;
  notesHtml: string;
  url: string;
  latest: boolean;
  beta: boolean;
};

export type ChangelogData = {
  entries: ChangelogEntry[];
  source: "releases" | "commits" | "empty";
};

export type InstallerUpdate = {
  date: string;
  sha: string;
  url: string;
};

const GITHUB_API = "https://api.github.com";
const REVALIDATE_SECONDS = 3600;
const INSTALLER_REVALIDATE_SECONDS = 600;
const TIMEOUT_MS = 6000;

function githubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "flux-code-website",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

async function fetchGithub<T>(
  path: string,
  revalidate = REVALIDATE_SECONDS,
): Promise<T | null> {
  try {
    const response = await fetch(`${GITHUB_API}/${path}`, {
      headers: githubHeaders(),
      next: { revalidate },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}

function firstMeaningfulLine(body: string): string {
  const line = body
    .split(/\r?\n/)
    .map((part) => part.trim())
    .find((part) => part.length > 0 && !part.startsWith("<!--"));

  if (!line) {
    return "";
  }

  return line
    .replace(/^#{1,6}\s+/, "")
    .replace(/^[-*+]\s+/, "")
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .slice(0, 140);
}

function commitDate(commit: GithubCommit): string {
  return (
    commit.commit.committer?.date ??
    commit.commit.author?.date ??
    new Date(0).toISOString()
  );
}

async function mapReleases(
  releases: GithubRelease[],
): Promise<ChangelogEntry[]> {
  return Promise.all(
    releases.map(async (release, index) => {
      const body = release.body?.trim() ?? "";
      const title =
        release.name?.trim() ||
        firstMeaningfulLine(body) ||
        `Release ${release.tag_name}`;

      return {
        id: `release-${release.id}`,
        kind: "release" as const,
        version: release.tag_name?.trim() || "Unreleased",
        title,
        date: release.published_at ?? release.created_at,
        notesHtml: body ? await renderReleaseNotes(body) : "",
        url: release.html_url,
        latest: index === 0,
        beta: release.prerelease,
      };
    }),
  );
}

async function mapCommits(commits: GithubCommit[]): Promise<ChangelogEntry[]> {
  return Promise.all(
    commits.map(async (commit, index) => {
      const message = commit.commit.message?.trim() ?? "";
      const lines = message.split(/\r?\n/);
      const body = lines.slice(1).join("\n").trim();
      const shortSha = commit.sha.slice(0, 7);

      return {
        id: `commit-${commit.sha}`,
        kind: "commit" as const,
        version: shortSha,
        title: firstMeaningfulLine(message) || shortSha,
        date: commitDate(commit),
        notesHtml: body ? await renderReleaseNotes(body) : "",
        url: commit.html_url,
        latest: index === 0,
        beta: false,
      };
    }),
  );
}

/**
 * Recent releases, or recent commits when the repository has no published
 * releases. Any failure resolves to the empty state so the page never breaks.
 */
export async function getChangelog(): Promise<ChangelogData> {
  const repoPath = getRepoPath();

  if (!repoPath) {
    return { entries: [], source: "empty" };
  }

  const releases = await fetchGithub<GithubRelease[]>(
    `repos/${repoPath}/releases?per_page=30`,
  );

  if (Array.isArray(releases)) {
    const published = releases
      .filter((release) => !release.draft)
      .sort((a, b) => {
        const aDate = a.published_at ?? a.created_at;
        const bDate = b.published_at ?? b.created_at;
        return new Date(bDate).getTime() - new Date(aDate).getTime();
      })
      .slice(0, 30);

    if (published.length > 0) {
      return { entries: await mapReleases(published), source: "releases" };
    }
  }

  const commits = await fetchGithub<GithubCommit[]>(
    `repos/${repoPath}/commits?per_page=30`,
  );

  if (Array.isArray(commits) && commits.length > 0) {
    return {
      entries: await mapCommits(commits.slice(0, 30)),
      source: "commits",
    };
  }

  return { entries: [], source: "empty" };
}

/**
 * Optional "Updated" label for the installer. Reads the latest commit that
 * touched release/Installer.exe and fails quietly when GitHub is unavailable.
 */
export async function getInstallerUpdate(): Promise<InstallerUpdate | null> {
  const repoPath = getRepoPath();

  if (!repoPath || !isDownloadLive()) {
    return null;
  }

  const commits = await fetchGithub<GithubCommit[]>(
    `repos/${repoPath}/commits?path=release/Installer.exe&per_page=1`,
    INSTALLER_REVALIDATE_SECONDS,
  );

  const commit = commits?.[0];
  if (!commit) {
    return null;
  }

  const date = commit.commit.committer?.date ?? commit.commit.author?.date;
  if (!date) {
    return null;
  }

  return {
    date,
    sha: commit.sha.slice(0, 7),
    url: commit.html_url,
  };
}
