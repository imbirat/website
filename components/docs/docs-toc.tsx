"use client";

import { useEffect, useState } from "react";
import type { DocSection } from "@/lib/docs";
import { cn } from "@/lib/utils";

type TocItem = Pick<DocSection, "id" | "title">;

/**
 * Distance from the top of the viewport at which a section counts as current. A heading that
 * was jumped to rests 200px from the top (the page's scroll padding of 5.5rem plus its own
 * scroll margin of 7rem), so the threshold sits just below that.
 */
const ACTIVATION_OFFSET = 216;

/** Right-hand table of contents. The current section follows the scroll position. */
export function DocsToc({ items }: { items: ReadonlyArray<TocItem> }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const headings = items.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      // The last heading above the offset is the current one.
      let current = headings[0].id;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > ACTIVATION_OFFSET) break;
        current = heading.id;
      }
      // A short last section never reaches the offset: at the end of the page it is still current.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = headings[headings.length - 1].id;
      }
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  // Before hydration the first section is shown as current, as on the server.
  const current = active ?? items[0]?.id;

  return (
    <nav aria-labelledby="docs-toc-title" className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pb-6">
      <p id="docs-toc-title" className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">
        On this page
      </p>
      <ol className="mt-4 space-y-0.5 border-l border-border">
        {items.map((item) => {
          const selected = current === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={selected ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l py-2 pl-4 pr-2 text-sm leading-snug transition-colors duration-200",
                  selected ? "border-foreground text-foreground" : "border-transparent text-secondary hover:text-foreground",
                )}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
