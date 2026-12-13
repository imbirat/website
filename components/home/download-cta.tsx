import { ArrowRight } from "lucide-react";
import siteConfig from "@/site.config";
import { LogoMark } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { DownloadButton, versionLabel } from "@/components/ui/download-button";
import { Container } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

/** Last call to action before the footer. Mirrors the /download page. */
export function DownloadCta() {
  const details = [siteConfig.platform.requirement, versionLabel()].filter(Boolean).join(" · ");

  return (
    <section aria-labelledby="download-cta-title" className="pb-20 sm:pb-28 lg:pb-32">
      <Container>
        <Reveal>
          <div className="glow-top relative overflow-hidden rounded-3xl border border-border bg-surface px-6 py-14 text-center sm:px-12 sm:py-20">
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <div aria-hidden="true" className="glow-line pointer-events-none absolute left-1/2 top-0 h-px w-48 -translate-x-1/2" />
            <div className="relative mx-auto flex max-w-[46rem] flex-col items-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card">
                <LogoMark className="h-6 w-6" />
              </span>
              <h2
                id="download-cta-title"
                className="mt-6 text-balance text-[clamp(1.875rem,4.2vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em]"
              >
                Ready to build something?
              </h2>
              <p className="mt-5 text-pretty text-base leading-relaxed text-secondary sm:text-lg">
                Bring your ideas, your models, and your projects together with Flux Code.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <DownloadButton size="lg" label="Download Flux Code" />
                <ButtonLink href="/changelog" variant="secondary" size="lg">
                  See what&apos;s new
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
              <p className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-secondary">{details}</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
