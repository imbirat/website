import type { ReactNode } from "react";
import siteConfig from "@/site.config";
import { siteUrl } from "@/lib/site";

export type LegalSection = { title: string; body: ReactNode };
export type LegalDoc = { slug: string; title: string; description: string; sections: ReadonlyArray<LegalSection> };

const { ownerName, contactEmail, governingLaw, lastUpdated } = siteConfig.legal;

/*
 * Owner details are not known yet and are never invented: the wording below
 * stays neutral until ownerName, contactEmail and governingLaw are filled in
 * site.config.ts. See DECISIONS.md.
 */
const operator = ownerName || "the developer of Flux Code";
const contact = contactEmail ? (
  <>
    write to <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
  </>
) : (
  "contact the developer through the project's public channels"
);
const law = governingLaw || "the laws of the developer's place of business";

export const privacyPolicy: LegalDoc = {
  slug: "privacy-policy",
  title: "Privacy Policy",
  description: "What Flux Code stores on your computer, what leaves it, and who receives that.",
  sections: [
    {
      title: "What this policy covers",
      body: (
        <p>
          This policy explains how Flux Code, the Windows desktop application, and this website handle information. The short version: your
          work stays on your computer, and what leaves it goes to the AI provider you connect.
        </p>
      ),
    },
    {
      title: "Conversations and project files",
      body: (
        <>
          <p>
            Conversations and project history are stored locally on your computer. Flux Code does not keep a copy on its own servers. Files
            the agent reads or changes stay in the project folder you opened.
          </p>
          <p>
            When you send a message, its content, together with the project context the agent needs, goes from your computer directly to the
            AI provider you selected. That provider handles it under its own privacy policy.
          </p>
        </>
      ),
    },
    {
      title: "Settings",
      body: <p>Application settings are stored locally on your computer as well. No Flux Code account exists and none is needed.</p>,
    },
    {
      title: "API keys",
      body: (
        <p>
          API keys you add are kept in the secure credential store of your operating system. They are used to sign requests to the provider
          they belong to and are not sent anywhere else.
        </p>
      ),
    },
    {
      title: "Update checks",
      body: (
        <p>
          When the application checks for a newer version, it requests release information from the project&apos;s GitHub Releases page. GitHub
          receives that request, including your IP address. Nothing from your conversations or projects is sent with it.
        </p>
      ),
    },
    {
      title: "Analytics and telemetry",
      body: siteConfig.product.telemetry ? (
        <p>The application includes usage tracking; see the in-app settings for what is collected and how to turn it off.</p>
      ) : (
        <p>The application does not include usage tracking: no analytics and no telemetry.</p>
      ),
    },
    {
      title: "This website",
      body: (
        <>
          <p>This website sets no analytics or advertising cookies and loads no third-party trackers.</p>
          <p>
            Where applicable, the hosting provider keeps standard request logs (such as IP address, browser, requested page and time of the
            request) that are needed to serve the site and keep it secure.
          </p>
        </>
      ),
    },
    {
      title: "Deleting your data",
      body: (
        <ul>
          <li>Conversations and settings: delete them in the app, or remove the application&apos;s data from your computer.</li>
          <li>API keys: remove them from the provider settings of the app.</li>
          <li>Data held by an AI provider: request deletion from that provider.</li>
        </ul>
      ),
    },
    {
      title: "Changes and contact",
      body: (
        <>
          <p>
            If this policy changes, the new version is published on this page with a new date. Questions about privacy: {contact}.
          </p>
          <p>
            Last updated: <time dateTime={lastUpdated}>{lastUpdated}</time>.
          </p>
        </>
      ),
    },
  ],
};

export const terms: LegalDoc = {
  slug: "terms",
  title: "Terms of Service",
  description: "The conditions under which Flux Code is offered, and what you are responsible for.",
  sections: [
    {
      title: "Accepting these terms",
      body: (
        <p>
          By downloading or using Flux Code you agree to these terms. If you use the application for an organisation, you confirm that you
          may bind it to them.
        </p>
      ),
    },
    {
      title: "Using Flux Code",
      body: (
        <p>
          You may use Flux Code for your own projects, commercially or otherwise, in line with any license that ships with the application.
          You are responsible for using it lawfully and for respecting the rights of others, including the licenses of the code and content
          you work with.
        </p>
      ),
    },
    {
      title: "Your AI provider and its costs",
      body: (
        <p>
          Flux Code does not include model access. You add API keys from providers you choose, and you are responsible for those keys, for
          keeping them secret and for every cost your usage causes at the provider. The provider&apos;s own terms apply to your account.
        </p>
      ),
    },
    {
      title: "AI output",
      body: (
        <p>
          Output produced with the help of an AI model can be inaccurate, incomplete or unsuitable. It is not professional advice of any
          kind. Review what the agent writes before you rely on it or publish it.
        </p>
      ),
    },
    {
      title: "Files, commands and permissions",
      body: (
        <>
          <p>
            The agent edits files and runs commands on your computer, with your user&apos;s permissions. In <strong>Ask for
            permissions</strong>{" "}
            you approve commands and file changes before they run; in <strong>Full access</strong> they run without prompts. Either way, a
            command can delete files, change your system or reach the network.
          </p>
          <p>
            You are responsible for the projects you open and for keeping backups, for example in version control. Use Full access only on
            projects you trust.
          </p>
        </>
      ),
    },
    {
      title: "Updates",
      body: <p>Flux Code may check GitHub Releases for a newer version and offer it from the app.</p>,
    },
    {
      title: "No warranty",
      body: (
        <p>
          To the maximum extent permitted by law, Flux Code and this website are provided \u201cas is\u201d and \u201cas available\u201d, without warranties of
          any kind, express or implied, including merchantability, fitness for a particular purpose and non-infringement.
        </p>
      ),
    },
    {
      title: "Limitation of liability",
      body: (
        <>
          <p>
            To the maximum extent permitted by law, {operator} is not liable for indirect, incidental, special, consequential or punitive
            damages, or for loss of data, profits or revenue, arising from your use of Flux Code, even if advised of the possibility. Where
            the law does not allow such an exclusion, liability is limited to the extent the law allows.
          </p>
          <p>Nothing in these terms limits liability that cannot be limited by law.</p>
        </>
      ),
    },
    {
      title: "Changes to these terms",
      body: <p>If these terms change, the new version is published on this page with a new date and applies from then on.</p>,
    },
    {
      title: "Governing law and contact",
      body: (
        <>
          <p>
            These terms are governed by {law}, without regard to conflict-of-law rules. Questions about these terms: {contact}.
          </p>
          <p>
            Last updated: <time dateTime={lastUpdated}>{lastUpdated}</time>. Site: {siteUrl}
          </p>
        </>
      ),
    },
  ],
};
