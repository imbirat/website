import type { MetadataRoute } from "next";
import { guides } from "@/content/docs";
import { docPath } from "@/lib/docs";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/download", "/changelog", "/docs", ...guides.map((guide) => docPath(guide.slug)), "/privacy-policy", "/terms"];
  return routes.map((path) => ({ url: absoluteUrl(path), changeFrequency: "weekly", priority: path === "/" ? 1 : 0.7 }));
}
