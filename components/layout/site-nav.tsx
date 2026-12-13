"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/navigation";
import { useFocusTrap } from "@/lib/use-focus-trap";
import { LogoLockup } from "@/components/brand/logo";
import { buttonStyles } from "@/components/ui/button";

const DESKTOP_QUERY = "(min-width: 1024px)";

type SiteNavProps = {
  /** Repository URL, or null while the repository is not configured. */
  githubUrl: string | null;
  /** Direct installer URL, or null while downloads are unavailable. */
  downloadHref: string | null;
};

export function SiteNav({ githubUrl, downloadHref }: SiteNavProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // The menu remembers the path it was opened on; on any other path it is closed.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    // Another page: forget the menu, so coming back never reopens it.
    setSeenPath(pathname);
    setOpenPath(null);
  }
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // In-page anchors stay plain hash links on the homepage so the browser
  // scrolls smoothly instead of running a route change.
  const localHref = (href: string) => (pathname === "/" ? href.replace(/^\/(?=#)/, "") : href);
  const state = (href: string) => {
    if (href.includes("#")) return undefined;
    if (pathname === href) return "page";
    return pathname.startsWith(`${href}/`) ? "true" : undefined;
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (query.matches) setOpenPath(null);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useFocusTrap({ open, panelRef, onClose: () => setOpenPath(null), returnFocusRef: toggleRef });

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color] duration-300",
          scrolled ? "border-border bg-background/85" : "border-transparent bg-background/55",
        )}
      >
        <div className="relative mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <LogoLockup />

          <nav aria-label="Primary" className="absolute left-1/2 hidden h-full -translate-x-1/2 items-center gap-1 lg:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={localHref(item.href)}
                aria-current={state(item.href)}
                className={cn(
                  "inline-flex h-11 items-center rounded-md px-3 text-sm transition-colors hover:text-foreground",
                  state(item.href) ? "text-foreground" : "text-secondary",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {githubUrl ? (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-11 items-center gap-1 rounded-md px-2 text-sm text-secondary transition-colors hover:text-foreground sm:inline-flex"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}

            {downloadHref ? (
              <a href={downloadHref} className={buttonStyles({ size: "sm", className: "px-4" })}>
                Download
              </a>
            ) : (
              <Link href="/download" className={buttonStyles({ size: "sm", className: "px-4" })}>
                Download
              </Link>
            )}

            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpenPath(open ? null : pathname)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md transition-colors hover:bg-foreground/5 lg:hidden"
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={panelRef}
        data-open={open}
        inert={!open}
        className={cn(
          "fixed inset-x-0 top-16 z-40 origin-top border-b border-border bg-background/95 px-5 pb-6 pt-3 backdrop-blur-xl transition-[opacity,transform,visibility] duration-300 ease-out lg:hidden",
          !open && "pointer-events-none invisible -translate-y-2 opacity-0",
        )}
      >
        <nav aria-label="Primary" className="flex flex-col">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpenPath(null)}
              aria-current={state(item.href)}
              className={cn(
                "flex h-12 items-center border-b border-border text-lg transition-colors hover:text-foreground",
                state(item.href) ? "text-foreground" : "text-secondary",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-1.5 rounded-md px-2 text-base text-secondary transition-colors hover:text-foreground"
            >
              GitHub
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
          {downloadHref ? (
            <a href={downloadHref} className={buttonStyles()}>
              Download
            </a>
          ) : (
            <Link href="/download" onClick={() => setOpenPath(null)} className={buttonStyles()}>
              Download
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
