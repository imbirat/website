import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { DownloadButton } from "@/components/ui/download-button";
import { Container } from "@/components/ui/section";
import siteConfig from "@/site.config";
import { HeroPreview } from "@/components/home/hero-preview";

/** Entrance staggering, in ms. Motion is reduced globally by the CSS media query. */
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="dot-grid absolute inset-0 -z-20" />
      <div aria-hidden="true" className="glow-top absolute inset-0 -z-10" />

      <Container className="pb-20 pt-16 sm:pb-28 sm:pt-20 lg:pt-24">
        <div className="mx-auto max-w-[70rem] text-center">
          <p className="shimmer-border animate-rise inline-flex items-center gap-2 rounded-full bg-background px-4 py-1.5 text-[13px] text-secondary">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-foreground" />
            Introducing Flux Code
          </p>

          <h1
            id="hero-title"
            className="mt-7 text-[clamp(2.5rem,7.4vw,5.25rem)] font-semibold leading-[1.04] tracking-[-0.045em]"
          >
            <span className="reveal-line">
              <span style={delay(120)}>Your AI coding agent.</span>
            </span>
            <span className="reveal-line">
              <span style={delay(220)}>Your computer. Your control.</span>
            </span>
          </h1>

          <p
            className="animate-rise mx-auto mt-7 max-w-[42rem] text-pretty text-base leading-relaxed text-secondary sm:text-lg"
            style={delay(320)}
          >
            Flux Code brings powerful AI coding agents directly to your desktop. Build projects, edit files, run
            commands, and turn ideas into working software with the AI provider you choose.
          </p>

          <div
            className="animate-rise mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={delay(420)}
          >
            <DownloadButton size="lg" />
            <ButtonLink href="#features" variant="secondary" size="lg">
              Explore features
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
          <p className="animate-rise mt-6 font-mono text-xs tracking-[0.04em] text-secondary" style={delay(500)}>
            {siteConfig.platform.label}
          </p>
        </div>

        <div className="animate-rise relative mt-14 sm:mt-16" style={delay(560)}>
          <div
            aria-hidden="true"
            className="absolute -inset-x-8 -bottom-16 -top-16 -z-10 bg-[radial-gradient(50%_60%_at_50%_50%,rgba(255,255,255,0.1),transparent_75%)] blur-2xl"
          />
          <HeroPreview />
        </div>
      </Container>
    </section>
  );
}
