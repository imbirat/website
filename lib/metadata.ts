import type { Metadata } from "next";

import { siteConfig } from "@/site.config";

export const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Flux Code, a desktop AI coding agent, above a dark app window with an AI coding session.",
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  socialTitle?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  socialTitle,
}: PageMetadataInput): Metadata {
  const social = socialTitle ?? `${title} — ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: path,
      siteName: siteConfig.name,
      title: social,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: social,
      description,
      images: [socialImage],
    },
  };
}
