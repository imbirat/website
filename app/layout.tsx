import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { cn } from "@/lib/utils";
import { githubRepoUrl, downloadUrl, siteUrl } from "@/lib/site";
import { homeMetadata, jsonLd } from "@/lib/seo";
import siteConfig from "@/site.config";
import { SiteNav } from "@/components/layout/site-nav";
import { SiteFooter } from "@/components/layout/footer";

export const metadata: Metadata = {
  ...homeMetadata,
  metadataBase: new URL(siteUrl),
  applicationName: siteConfig.name,
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/** Site-wide structured data. Page-specific graphs are added by each page. */
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteUrl,
    description: siteConfig.description,
    inLanguage: "en",
  },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cn(GeistSans.variable, GeistMono.variable)}>
      <body className="flex min-h-dvh flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteNav githubUrl={githubRepoUrl} downloadHref={downloadUrl} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
