import Image from "next/image";

import { GitHubIcon } from "@/components/icons";
import { getRepoUrl } from "@/site.config";

export function SiteFooter() {
  const repoUrl = getRepoUrl();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <a href="/home" className="brand brand-small" aria-label="Flux Code home">
          <Image
            src="/flux-code.svg"
            alt=""
            width={18}
            height={18}
            className="brand-mark brand-mark-small"
            unoptimized
          />
          <span className="brand-name brand-name-small">Flux Code</span>
        </a>

        <nav className="footer-nav" aria-label="Footer">
          <a href="/changelog">Changelog</a>
          <a href="/tos">Terms</a>
          <a href="/privacy-policy">Privacy Policy</a>
          {repoUrl ? (
            <a href={repoUrl} target="_blank" rel="noopener noreferrer">
              <GitHubIcon className="footer-link-icon" />
              GitHub
            </a>
          ) : null}
        </nav>

        <p className="footer-copy">© {year} Flux Code</p>
      </div>
    </footer>
  );
}
