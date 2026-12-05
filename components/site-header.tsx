import Image from "next/image";

import { BetaBadge } from "@/components/beta-badge";
import { DownloadButton } from "@/components/download-button";
import { GitHubButton } from "@/components/github-button";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <div className="brand-group">
          <a href="/home" className="brand" aria-label="Flux Code home">
            <Image
              src="/flux-code.svg"
              alt=""
              width={22}
              height={22}
              className="brand-mark"
              priority
              unoptimized
            />
            <span className="brand-name">Flux Code</span>
          </a>
          <BetaBadge className="beta-badge-header" />
        </div>

        <nav className="header-actions" aria-label="Primary">
          <GitHubButton size="sm" className="github-button-header" />
          <DownloadButton size="sm" />
        </nav>
      </div>
    </header>
  );
}
