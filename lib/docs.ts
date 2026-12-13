import type { ReactNode } from "react";

/** One numbered part of a guide. The id is the link target used by the table of contents. */
export type DocSection = {
  id: string;
  title: string;
  body: ReactNode;
};

export type DocGuide = {
  /** Path segment under /docs, e.g. "getting-started". */
  slug: string;
  title: string;
  /** One sentence, used by cards, search and the page description. */
  description: string;
  sections: ReadonlyArray<DocSection>;
};

/** What navigation and search need to know about a guide: plain data, safe to hand to a client component. */
export type DocGuideSummary = Pick<DocGuide, "slug" | "title" | "description"> & {
  sections: ReadonlyArray<Pick<DocSection, "id" | "title">>;
};

export function docPath(slug: string, sectionId?: string): string {
  return `/docs/${slug}${sectionId ? `#${sectionId}` : ""}`;
}

export type DocSearchEntry = {
  /** Link target, with an anchor for a section. */
  href: string;
  /** Main line of the result. */
  title: string;
  /** Second line: the description of a guide, or the opening words of a section. */
  text: string;
  /** Guide the entry belongs to, e.g. "Permissions". */
  group: string;
};

/** Case- and accent-insensitive form used for matching. */
function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/** Ranks search entries by how many query terms they contain; matches in titles count most. */
export function searchDocs(index: ReadonlyArray<DocSearchEntry>, rawQuery: string): ReadonlyArray<DocSearchEntry> {
  const terms = Array.from(new Set(normalize(rawQuery).split(/\s+/).filter(Boolean)));
  if (terms.length === 0) return [];
  const ranked = index.map((entry) => {
    const title = normalize(`${entry.group} ${entry.title}`);
    const text = normalize(entry.text);
    let score = 0;
    let matched = 0;
    for (const term of terms) {
      if (title.startsWith(term)) {
        score += 10;
        matched += 1;
      } else if (title.includes(term)) {
        score += 6;
        matched += 1;
      } else if (text.includes(term)) {
        score += 2;
        matched += 1;
      }
    }
    return { entry, score, matched };
  });
  // Entries matching every term win; with none, the best partial matches are shown.
  const complete = ranked.filter((item) => item.matched === terms.length);
  const pool = complete.length > 0 ? complete : ranked.filter((item) => item.matched > 0);
  return pool
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((item) => item.entry);
}
