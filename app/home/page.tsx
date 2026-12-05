import type { Metadata } from "next";

import { AppPreview } from "@/components/app-preview";
import { BetaBadge } from "@/components/beta-badge";
import { ComingSoon } from "@/components/coming-soon";
import { DownloadButton } from "@/components/download-button";
import { GitHubButton } from "@/components/github-button";
import {
  CheckIcon,
  HelpCircleIcon,
  KeyIcon,
  LockIcon,
  MonitorIcon,
  ShieldAlertIcon,
  ShieldCheckIcon,
  WindowListIcon,
} from "@/components/icons";
import { Section } from "@/components/section";
import { faqJsonLd, faqs } from "@/lib/faqs";
import { getInstallerUpdate } from "@/lib/github";
import { pageMetadata } from "@/lib/metadata";
import { getRepoUrl, isDownloadLive, siteConfig } from "@/site.config";

export const revalidate = 600;

export const metadata: Metadata = pageMetadata({
  title: "Your AI coding agent, on your desktop",
  description: siteConfig.description,
  path: "/home",
  socialTitle: "Flux Code — Your AI coding agent, on your desktop",
});

const features = [
  {
    icon: KeyIcon,
    title: "Use any AI provider",
    body: "Bring your own key for Groq, Google Gemini, Anthropic, OpenAI, OpenRouter, Nvidia or any OpenAI-compatible service.",
  },
  {
    icon: MonitorIcon,
    title: "Works on your computer",
    body: "Reads and creates files and folders, runs commands and builds whole projects.",
  },
  {
    icon: ShieldCheckIcon,
    title: "You stay in control",
    body: "In Ask mode, every command and file change needs your approval first. Full access is optional.",
  },
  {
    icon: WindowListIcon,
    title: "Browser and to-do list built in",
    body: "Preview what you are building and follow the agent’s progress without leaving the app.",
  },
  {
    icon: HelpCircleIcon,
    title: "It asks when unsure",
    body: "The agent can stop and ask you a question instead of guessing.",
  },
  {
    icon: LockIcon,
    title: "Private by design",
    body: "Chats stay on your computer, API keys live in your system’s credential vault, and there is no telemetry.",
  },
];

const providers = [
  "Groq",
  "Google Gemini",
  "Anthropic",
  "OpenAI",
  "OpenRouter",
  "Nvidia",
  "Your own",
];

const steps = [
  {
    number: "01",
    title: "Add your key",
    body: "Pick a provider in Settings and paste your API key.",
  },
  {
    number: "02",
    title: "Pick a folder",
    body: (
      <>
        Open a project, or let Flux Code create one in{" "}
        <code className="code-inline">Documents/Flux Projects</code>.
      </>
    ),
  },
  {
    number: "03",
    title: "Ask for what you want",
    body: "Describe it, then watch Flux Code plan, write files, run commands and preview the result.",
  },
];

const updatedDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function formatUpdatedDate(value: string): string | null {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? null
    : updatedDateFormatter.format(date);
}

export default async function HomePage() {
  const update = await getInstallerUpdate();
  const repoUrl = getRepoUrl();
  const downloadLive = isDownloadLive();
  const updatedDate = update ? formatUpdatedDate(update.date) : null;

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-inner">
          <h1 id="hero-title" className="hero-title">
            <span className="hero-line">Your AI coding agent,</span>{" "}
            <span className="hero-line hero-title-dim">on your desktop.</span>
          </h1>

          <p className="hero-lede">
            Flux Code reads your files, runs commands and builds projects on your
            computer, with the AI provider you choose.
          </p>

          <div className="hero-actions">
            <div className="hero-download-group">
              <DownloadButton />
              <BetaBadge className="beta-badge-hero" />
            </div>
            <GitHubButton />
            {!downloadLive ? <ComingSoon /> : null}
          </div>

          <p className="hero-meta">
            <span>Beta</span>
            <span className="meta-dot" aria-hidden="true" />
            <span>Windows 10 and 11</span>
            <span className="meta-dot" aria-hidden="true" />
            <a href="#install">Install help</a>
            {update && updatedDate ? (
              <>
                <span className="meta-dot" aria-hidden="true" />
                <span className="updated-label">
                  Updated{" "}
                  <time dateTime={update.date}>{updatedDate}</time>
                  {" · "}
                  <span className="mono">{update.sha}</span>
                </span>
              </>
            ) : null}
          </p>

          <AppPreview />
        </div>
      </section>

      <Section
        id="features"
        index="01"
        title="Everything you need to build with AI"
      >
        <ul className="feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <li key={feature.title} className="feature-cell">
                <Icon className="feature-icon" />
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-body">{feature.body}</p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section
        id="providers"
        index="02"
        title="Works with the providers you already use"
      >
        <ul className="provider-row">
          {providers.map((provider) => (
            <li
              key={provider}
              className={`provider-pill ${
                provider === "Your own" ? "provider-pill-custom" : ""
              }`}
            >
              {provider}
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="how-it-works"
        index="03"
        title="From idea to running code in three steps"
      >
        <ol className="steps">
          {steps.map((step) => (
            <li key={step.number} className="step">
              <span className="step-number" aria-hidden="true">
                {step.number}
              </span>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-body">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="install" index="04" title="Installing on Windows">
        <div className="install-card">
          <div className="install-grid">
            <div className="install-col">
              <p className="install-label">Requirements</p>
              <ul className="requirements">
                <li className="requirement">
                  <CheckIcon />
                  <span>Windows 10 or 11 (64-bit)</span>
                </li>
                <li className="requirement">
                  <CheckIcon />
                  <span>An internet connection for your AI provider</span>
                </li>
                <li className="requirement">
                  <CheckIcon />
                  <span>WebView2, installed automatically if it is missing</span>
                </li>
              </ul>
            </div>

            <div className="install-col">
              <p className="install-label">SmartScreen</p>
              <h3 className="install-head">
                <ShieldAlertIcon />
                Windows protected your PC
              </h3>
              <p className="install-text">
                Windows may show this warning because Flux Code is a new app.
                Choose <strong>More info</strong>, then{" "}
                <strong>Run anyway</strong>. Only download Flux Code from this
                site or the project’s official GitHub repository.
              </p>
            </div>
          </div>

          <p className="install-note">
            <strong>Beta.</strong> Flux Code is in beta and may change.{" "}
            {repoUrl ? (
              <>
                Report bugs on{" "}
                <a
                  href={`${repoUrl}/issues`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub Issues
                </a>
                . Only download Flux Code from this site or the project’s{" "}
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  official GitHub repository
                </a>
                .
              </>
            ) : (
              <>
                Report bugs on the project’s GitHub Issues page. Only download
                Flux Code from this site or the project’s official GitHub
                repository.
              </>
            )}
          </p>
        </div>
      </Section>

      <Section id="faq" index="05" title="Questions">
        <div className="faq">
          {faqs.map((faq) => (
            <details key={faq.question} className="faq-item">
              <summary>
                <span>{faq.question}</span>
                <span className="faq-marker" aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </Section>

      <section className="closing" aria-labelledby="closing-title">
        <div className="shell">
          <div className="closing-cta">
            <div className="closing-copy">
              <h2 id="closing-title" className="closing-title">
                Try the Flux Code beta
              </h2>
              <p className="closing-body">
                Flux Code is in beta. Download it for Windows, or follow the
                project on GitHub.
              </p>
            </div>
            <div className="closing-actions">
              <DownloadButton />
              <GitHubButton />
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
