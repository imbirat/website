import type { Metadata } from "next";
import { ArrowRight, Check, Download, KeyRound, Rocket, Wifi } from "lucide-react";
import siteConfig from "@/site.config";
import { githubReleasesUrl, downloadUrl } from "@/lib/site";
import { createMetadata } from "@/lib/seo";
import { LogoMark } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button";
import { DownloadButton, versionLabel } from "@/components/ui/download-button";
import { Container } from "@/components/ui/section";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = createMetadata({
  title: "Download Flux Code for Windows",
  description:
    "Download Flux Code for Windows 10 and 11 (64-bit) and build with an AI coding agent that works directly in your project folders.",
  path: "/download",
});

/** Everything needed before the first session, limited to what the site can state. */
const requirements = [
  { icon: Check, title: "Windows 10 or 11, 64-bit", text: "Flux Code is a Windows desktop app. Other operating systems are not supported." },
  { icon: KeyRound, title: "An API key", text: "Bring a key from a provider such as Anthropic, OpenAI, Google Gemini, Groq, OpenRouter or Nvidia, or add a custom provider." },
  { icon: Wifi, title: "An internet connection", text: "Needed to download the app and to reach your AI provider. The app itself runs on your computer." },
];

/** What happens after the installer is downloaded. */
const installSteps: ReadonlyArray<{ icon: typeof Download; title: string; text: string }> = [
  { icon: Download, title: "Get the installer", text: "Use the download button on this page to get the latest installer." },
  { icon: Rocket, title: "Run it and start Flux Code", text: "Open the installer, follow its prompts, then launch the app." },
  { icon: KeyRound, title: "Add your AI provider", text: "Add an API key in settings and choose a model to start your first chat." },
];

export default function DownloadPage() {
  const available = Boolean(downloadUrl);
  const version = versionLabel();
  const details = [siteConfig.platform.label, version].filter(Boolean).join(" · ");

  return (
    <Container className="py-14 sm:py-20 lg:py-24">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <PageHeader eyebrow="Download" title="Flux Code for Windows" description="Bring AI coding agents to your desktop. Build projects, edit files, run commands, and turn ideas into working software with the AI provider you choose.">
            <div className="animate-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "240ms" }}>
              <DownloadButton size="lg" />
              <ButtonLink href="/docs/getting-started" variant="secondary" size="lg">
                Installation guide
              </ButtonLink>
            </div>
            <p className="animate-rise mt-5 font-mono text-xs uppercase tracking-[0.16em] text-secondary" style={{ animationDelay: "300ms" }}>
              {details}
            </p>
          </PageHeader>

          {available ? null : (
            <p
              role="note"
              className="animate-rise mt-6 max-w-[36rem] rounded-lg border border-border bg-card px-4 py-3 text-sm leading-relaxed text-secondary"
              style={{ animationDelay: "360ms" }}
            >
              Flux Code has not been released yet. The first public download will be published on this page
              {githubReleasesUrl ? " and on GitHub Releases" : ""} — no installer is available to download today.
            </p>
          )}

          <h2 className="mt-14 text-xl font-semibold tracking-[-0.02em] sm:text-2xl">Before you install</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {requirements.map((item) => (
              <li key={item.title} className="flex gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card">
                  <item.icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-medium">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-secondary">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <div aria-hidden="true" className="glow-top pointer-events-none absolute inset-0" />
            <div className="relative">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card">
                <LogoMark className="h-5 w-5" />
              </span>
              {available ? (
                <>
                  <h2 className="mt-5 text-lg font-semibold tracking-[-0.02em]">Install in three steps</h2>
                  <ol className="mt-5 space-y-4">
                    {installSteps.map(({ icon: StepIcon, title, text }, i) => (
                      <li key={title} className="flex gap-4">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card">
                          <StepIcon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-secondary">Step {i + 1}</p>
                          <h3 className="mt-0.5 text-sm font-medium">{title}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-secondary">{text}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <ButtonLink href="/docs/getting-started" variant="secondary" size="md" className="mt-6">
                    Read the getting-started guide
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                </>
              ) : (
                <>
                  <h2 className="mt-5 text-lg font-semibold tracking-[-0.02em]">Coming soon</h2>
                  <p className="mt-3 text-sm leading-relaxed text-secondary">
                    The app is not available for download yet. Until the first release is published you can read about how it works and what to
                    expect from the first session.
                  </p>
                  <ul className="mt-5 space-y-3">
                    <li>
                      <ButtonLink href="/docs" variant="secondary" size="md" className="w-full justify-between">
                        Browse the documentation
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </ButtonLink>
                    </li>
                    <li>
                      <ButtonLink href="/changelog" variant="secondary" size="md" className="w-full justify-between">
                        Changelog
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </ButtonLink>
                    </li>
                  </ul>
                </>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </Container>
  );
}
