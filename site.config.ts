export type SiteConfig = {
  name: string;
  url: string;
  description: string;
  downloadUrl: string;
  github: {
    owner: string;
    repo: string;
  };
};

/**
 * The single place to configure the site.
 *
 * downloadUrl: leave empty to show the "Coming soon" state. When it is set,
 * every Download button becomes a link. This points at the installer committed
 * to the repository's release/Installer.exe, so it always serves the newest
 * build.
 *
 * github.owner + github.repo: set both to enable the changelog, the installer
 * "Updated" label and the GitHub buttons. Flux Code has no GitHub Releases yet,
 * so the changelog falls back to the latest commits on main.
 *
 * url: the production origin, used for canonical URLs, sitemap and social
 * cards. Replace the example before launch.
 */
export const siteConfig: SiteConfig = {
  name: "Flux Code",
  url: "https://fluxcode.example",
  description:
    "A desktop AI coding agent. Flux Code reads your files, runs commands and builds projects on your computer, with the AI provider you choose.",
  downloadUrl:
    "https://github.com/imbirat/Flux-Code/raw/main/release/Installer.exe",
  github: {
    owner: "imbirat",
    repo: "Flux-Code",
  },
};

export function isDownloadLive(): boolean {
  return siteConfig.downloadUrl.trim().length > 0;
}

export function getRepoPath(): string | null {
  const owner = siteConfig.github.owner.trim();
  const repo = siteConfig.github.repo.trim();

  if (!owner || !repo) {
    return null;
  }

  return `${owner}/${repo}`;
}

export function getRepoUrl(): string | null {
  const repoPath = getRepoPath();
  return repoPath ? `https://github.com/${repoPath}` : null;
}
