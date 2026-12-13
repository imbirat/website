import { Hero } from "@/components/home/hero";
import { Features } from "@/components/home/features";
import { ProvidersSection } from "@/components/home/providers-section";
import { HowItWorks } from "@/components/home/how-it-works";
import { ControlSection } from "@/components/home/control";
import { Showcase } from "@/components/home/showcase";
import { Demo } from "@/components/home/demo";
import { Faq } from "@/components/home/faq";
import { DownloadCta } from "@/components/home/download-cta";
import siteConfig from "@/site.config";
import { faqItems } from "@/content/faq";
import { absoluteUrl, downloadUrl } from "@/lib/site";
import { jsonLd } from "@/lib/seo";

/**
 * Structured data for the home page. Ratings and offers are left out on
 * purpose: the product has no published ratings yet and its pricing has not
 * been announced, and neither may be invented.
 */
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    operatingSystem: "Windows 10, Windows 11",
    applicationCategory: "DeveloperApplication",
    description: siteConfig.description,
    url: absoluteUrl("/"),
    ...(downloadUrl ? { downloadUrl } : {}),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structuredData)} />
      <Hero />
      <Features />
      <ProvidersSection />
      <HowItWorks />
      <ControlSection />
      <Showcase />
      <Demo />
      <Faq />
      <DownloadCta />
    </>
  );
}
