import { isValidElement, type ReactNode } from "react";
import { docPath, type DocGuide, type DocGuideSummary, type DocSearchEntry } from "@/lib/docs";
import { featuresGuide } from "./features";
import { gettingStarted } from "./getting-started";
import { permissionsGuide } from "./permissions";
import { providersGuide } from "./providers";

/** Every guide, in reading order. The order also drives Previous / Next. */
export const guides: ReadonlyArray<DocGuide> = [gettingStarted, providersGuide, permissionsGuide, featuresGuide];

export function findGuide(slug: string): DocGuide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function toSummary(guide: DocGuide): DocGuideSummary {
  return {
    slug: guide.slug,
    title: guide.title,
    description: guide.description,
    sections: guide.sections.map(({ id, title }) => ({ id, title })),
  };
}

export type DocNeighbours = { prev: DocGuideSummary | null; next: DocGuideSummary | null };

/** The guides before and after `slug`, for the links at the end of an article. */
export function guideNeighbours(slug: string): DocNeighbours {
  const index = guides.findIndex((guide) => guide.slug === slug);
  const prev = index > 0 ? guides[index - 1] : undefined;
  const next = index >= 0 ? guides[index + 1] : undefined;
  return { prev: prev ? toSummary(prev) : null, next: next ? toSummary(next) : null };
}

/** Plain data for the sidebar tree: safe to hand to a client component. */
export const docNavGuides: ReadonlyArray<DocGuideSummary> = guides.map(toSummary);

/** Text content of authored JSX, used for search and excerpts. */
function plainText(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(plainText).join(" ");
  if (isValidElement<{ children?: ReactNode }>(node)) return plainText(node.props.children);
  return "";
}

/** First roughly 150 characters of a text, cut at a word boundary. */
function excerpt(text: string): string {
  const words = text.replace(/\s+/g, " ").trim().split(" ");
  const out: string[] = [];
  for (const word of words) {
    if (out.join(" ").length + word.length + 1 > 150) break;
    out.push(word);
  }
  return `${out.join(" ")}\u2026`;
}

/** One entry per guide and per section; searched on the client. */
export const docSearchIndex: ReadonlyArray<DocSearchEntry> = guides.flatMap((guide) => [
  { href: docPath(guide.slug), title: guide.title, text: guide.description, group: "Guide" },
  ...guide.sections.map((section) => ({
    href: docPath(guide.slug, section.id),
    title: section.title,
    text: excerpt(plainText(section.body)),
    group: guide.title,
  })),
]);
