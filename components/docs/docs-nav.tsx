"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu, Search, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { docPath, searchDocs, type DocGuideSummary, type DocSearchEntry } from "@/lib/docs";
import { restoreFocus, useFocusTrap } from "@/lib/use-focus-trap";
import { cn } from "@/lib/utils";

type DocsNavProps = {
  /** Every guide with its sections, as plain data. */
  guides: ReadonlyArray<DocGuideSummary>;
  /** Entries searched by the search dialog. */
  search: ReadonlyArray<DocSearchEntry>;
};

const DESKTOP_QUERY = "(min-width: 1024px)";

const control =
  "inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors duration-200 hover:border-[#3f3f46] hover:bg-raised";

const subscribeToNothing = () => () => {};
const readsMacShortcut = () => navigator.userAgent.toLowerCase().includes("mac");
const serverReadsMacShortcut = () => false;

/** Section links of the guide that is open: plain anchors, so the browser scrolls to the heading. */
function SectionLinks({ guide, touch }: { guide: DocGuideSummary; touch: boolean }) {
  const style = cn(
    "flex items-center py-1.5 pl-4 pr-2 text-sm leading-snug text-secondary transition-colors duration-200 hover:text-foreground",
    touch ? "min-h-11" : "min-h-9",
  );
  return (
    <ol className="ml-[7px] mt-0.5 border-l border-border">
      {guide.sections.map((section) => (
        <li key={section.id}>
          <a href={`#${section.id}`} className={style}>
            {section.title}
          </a>
        </li>
      ))}
    </ol>
  );
}

/**
 * Documentation navigation. Below lg it is a compact Menu / Search bar that
 * opens a drawer; from lg it is the sticky sidebar tree. Both share the
 * search dialog.
 */
export function DocsNav({ guides, search }: DocsNavProps) {
  const pathname = usePathname();
  const currentSlug = pathname.match(/^\/docs\/([^/]+)/)?.[1] ?? null;
  // A panel remembers the path it was opened on; on any other path it is closed.
  const [menuPath, setMenuPath] = useState<string | null>(null);
  const [searchPath, setSearchPath] = useState<string | null>(null);
  const menuOpen = menuPath === pathname;
  const searchOpen = searchPath === pathname;
  const [query, setQuery] = useState("");
  // Cmd instead of Ctrl on macOS. The server knows no user agent and renders the default.
  const isMac = useSyncExternalStore(subscribeToNothing, readsMacShortcut, serverReadsMacShortcut);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const searchPanelRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  // The search has several triggers; remember which one was used to return focus there.
  const searchTriggerRef = useRef<HTMLElement | null>(null);

  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    // Another page: forget both panels, so coming back never reopens one.
    setSeenPath(pathname);
    setMenuPath(null);
    setSearchPath(null);
  }

  const closeMenu = () => setMenuPath(null);
  const closeSearch = () => setSearchPath(null);
  const openSearch = (trigger: HTMLElement | null) => {
    searchTriggerRef.current = trigger;
    setQuery("");
    setMenuPath(null);
    setSearchPath(pathname);
  };

  useFocusTrap({ open: menuOpen, panelRef: menuPanelRef, onClose: closeMenu, returnFocusRef: menuTriggerRef });
  useFocusTrap({
    open: searchOpen,
    panelRef: searchPanelRef,
    onClose: closeSearch,
    returnFocusRef: searchTriggerRef,
    initialFocusSelector: "input",
  });

  // Leaving the mobile layout closes the drawer, whose trigger only exists there.
  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => {
      if (media.matches) setMenuPath(null);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  // Ctrl/Cmd+K opens search, as on most documentation sites.
  useEffect(() => {
    if (searchOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      searchTriggerRef.current = null;
      setQuery("");
      setMenuPath(null);
      setSearchPath(pathname);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, pathname]);

  const results = useMemo(() => searchDocs(search, query), [search, query]);
  const trimmed = query.trim();
  const resultLabel = trimmed ? `${results.length} ${results.length === 1 ? "result" : "results"}` : "All guides";

  // Arrow keys move between the result links; Tab works as usual.
  const onSearchKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const links = Array.from(event.currentTarget.querySelectorAll<HTMLElement>("a"));
    if (links.length === 0) return;
    event.preventDefault();
    const index = links.indexOf(document.activeElement as HTMLElement);
    const last = links.length - 1;
    const next = event.key === "ArrowDown" ? links[Math.min(index + 1, last)] : links[index === -1 ? last : Math.max(index - 1, 0)];
    next?.focus();
  };

  // Only the open guide shows its sections, which keeps the tree short.
  const tree = (touch: boolean) => (
    <ul className="space-y-1">
      {guides.map((guide) => {
        const current = guide.slug === currentSlug;
        return (
          <li key={guide.slug}>
            <Link
              href={docPath(guide.slug)}
              aria-current={current ? "page" : undefined}
              onClick={closeMenu}
              className={cn(
                "flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors duration-200 hover:bg-card hover:text-foreground",
                current ? "bg-card text-foreground" : "text-secondary",
              )}
            >
              {guide.title}
            </Link>
            {current ? <SectionLinks guide={guide} touch={touch} /> : null}
          </li>
        );
      })}
    </ul>
  );

  const shortcut = isMac ? "Cmd K" : "Ctrl K";
  const dismissMenu = () => {
    closeMenu();
    restoreFocus(menuTriggerRef);
  };
  const dismissSearch = () => {
    closeSearch();
    restoreFocus(searchTriggerRef);
  };

  return (
    <>
      {/* Compact controls above the article; the sidebar takes over from lg. */}
      <div className="flex gap-2 border-b border-border pb-5 lg:hidden">
        <button
          ref={menuTriggerRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="docs-menu"
          onClick={() => setMenuPath(menuOpen ? null : pathname)}
          className={control}
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
          Menu
        </button>
        <button type="button" aria-haspopup="dialog" onClick={(event) => openSearch(event.currentTarget)} className={control}>
          <Search className="h-4 w-4" aria-hidden="true" />
          Search
        </button>
      </div>

      <nav aria-label="Documentation" className="sticky top-24 hidden max-h-[calc(100dvh-7rem)] overflow-y-auto pb-6 lg:block">
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={(event) => openSearch(event.currentTarget)}
          className="flex h-11 w-full items-center gap-3 rounded-md border border-border bg-card px-3 text-sm text-secondary transition-colors duration-200 hover:border-[#3f3f46] hover:text-foreground"
        >
          <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="flex-1 text-left">Search documentation</span>
          <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-xs text-secondary">{shortcut}</kbd>
        </button>
        <div className="mt-6">{tree(false)}</div>
      </nav>

      {/* Mobile drawer */}
      <div inert={!menuOpen} className={cn("fixed inset-0 z-[60] lg:hidden", !menuOpen && "pointer-events-none")}>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close navigation"
          onClick={dismissMenu}
          className={cn("absolute inset-0 bg-background/70 backdrop-blur-sm transition-opacity duration-300", !menuOpen && "opacity-0")}
        />
        <div
          id="docs-menu"
          ref={menuPanelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Documentation navigation"
          className={cn(
            "absolute inset-y-0 left-0 w-[min(20rem,84vw)] overflow-y-auto border-r border-border bg-background p-5 transition-[transform,visibility] duration-300 ease-out",
            !menuOpen && "invisible -translate-x-full",
          )}
        >
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">Documentation</p>
            <button
              type="button"
              aria-label="Close navigation"
              onClick={dismissMenu}
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-secondary transition-colors hover:bg-foreground/5 hover:text-foreground"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-4">{tree(true)}</div>
        </div>
      </div>

      {/* Search dialog */}
      <div inert={!searchOpen} className={cn("fixed inset-0 z-[70]", !searchOpen && "pointer-events-none")}>
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close search"
          onClick={dismissSearch}
          className={cn("absolute inset-0 bg-background/70 backdrop-blur-sm transition-opacity duration-300", !searchOpen && "opacity-0")}
        />
        <div
          ref={searchPanelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Search documentation"
          onKeyDown={onSearchKeyDown}
          className={cn(
            "relative mx-auto mt-[10vh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-[0_40px_120px_-30px_rgba(255,255,255,0.25)] transition-[opacity,transform,visibility] duration-200",
            !searchOpen && "invisible translate-y-2 opacity-0",
          )}
        >
          <div className="flex h-14 items-center gap-3 border-b border-border px-4">
            <Search className="h-[18px] w-[18px] shrink-0 text-secondary" aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              spellCheck={false}
              placeholder="Search documentation"
              aria-label="Search documentation"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="h-full min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted"
            />
            <kbd className="hidden rounded border border-border bg-background px-1.5 py-0.5 font-mono text-xs text-muted sm:inline-block">Esc</kbd>
          </div>
          <div className="max-h-[min(60vh,30rem)] overflow-y-auto p-2">
            <p className="px-3 pb-2 pt-1.5 font-mono text-xs uppercase tracking-[0.16em] text-secondary">{resultLabel}</p>
            {results.length > 0 ? (
              <ul>
                {results.map((entry) => (
                  <li key={entry.href}>
                    <Link
                      href={entry.href}
                      onClick={closeSearch}
                      className="flex min-h-11 flex-col justify-center gap-0.5 rounded-lg px-3 py-2 transition-colors duration-150 hover:bg-raised focus-visible:bg-raised"
                    >
                      <span className="flex items-center gap-1 text-sm font-medium text-foreground">
                        <span className="text-secondary">{entry.group}</span>
                        <ChevronRight className="h-3 w-3 shrink-0 text-muted" aria-hidden="true" />
                        {entry.title}
                      </span>
                      <span className="truncate text-xs text-secondary">{entry.text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p role="status" className="px-3 py-6 text-center text-sm text-secondary">
                No results for &ldquo;{trimmed}&rdquo;.
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
