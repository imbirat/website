import type { ReactNode } from "react";
import { downloadLink, faqLink, legalLinks } from "@/lib/navigation";
import { githubRepoUrl } from "@/lib/site";
import { LogoLockup } from "@/components/brand/logo";
import { CurrentYear } from "@/components/layout/current-year";

type FooterLinkProps = { href: string; children: ReactNode };

/** External links open in a new tab; internal ones stay in this one. */
function FooterLink({ href, children }: FooterLinkProps) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="text-sm text-secondary transition-colors hover:text-foreground"
    >
      {children}
    </a>
  );
}

/** The GitHub link only exists once the repository is configured. */
const columns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      downloadLink,
      { label: "Changelog", href: "/changelog" },
      ...(githubRepoUrl ? [{ label: "GitHub", href: githubRepoUrl }] : []),
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Getting Started", href: "/docs/getting-started" },
      { label: "Providers", href: "/docs/providers" },
      faqLink,
    ],
  },
  { title: "Legal", links: legalLinks },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid w-full max-w-7xl gap-x-8 gap-y-12 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:px-10 lg:py-20">
        <div className="max-w-xs">
          <LogoLockup />
          <p className="mt-4 text-sm leading-relaxed text-secondary">An AI coding agent built for your desktop.</p>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-sm font-medium">{column.title}</h2>
            <ul className="mt-4 space-y-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-border">
        <p className="mx-auto w-full max-w-7xl px-5 py-6 text-sm text-secondary sm:px-8 lg:px-10">
          © <CurrentYear /> Flux Code. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
