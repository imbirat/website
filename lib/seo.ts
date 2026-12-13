import type { Metadata } from "next";
import siteConfig from "@/site.config";

type PageMetadata = {
  /** Page title without the site suffix. */
  title: string;
  description: string;
  /** Path used for the canonical URL. */
  path: string;
};

/** Per-page metadata. The Open Graph image comes from app/opengraph-image.png. */
export function createMetadata({ title, description, path }: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: "en_US",
      type: "website",
    },
    twitter: {
      title,
      description,
      card: "summary_large_image",
    },
  };
}

export const homeMetadata: Metadata = createMetadata({
  title: "Flux Code — Your AI coding agent. Your computer. Your control.",
  description: siteConfig.description,
  path: "/",
});

/** Serialises a JSON-LD graph for embedding in a <script type="application/ld+json">. */
export function jsonLd(graph: object | object[]): { __html: string } {
  // "<" is escaped so inline JSON can never close the script element.
  return { __html: JSON.stringify(graph).replace(/</g, "\\u003c") };
}
