import type { Metadata } from "next";

import { LegalToc } from "@/components/legal-toc";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Flux Code keeps chats, files and API keys on your computer, and the few times data goes to your AI provider or GitHub.",
  path: "/privacy-policy",
});

const toc = [
  { id: "local", label: "What stays on your computer" },
  { id: "provider", label: "What goes to your provider" },
  { id: "updates", label: "Update checks" },
  { id: "website", label: "This website" },
  { id: "delete", label: "Deleting your data" },
  { id: "children", label: "Children" },
  { id: "changes", label: "Changes to this policy" },
  { id: "contact", label: "Contact" },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="shell page">
      <header>
        <h1 className="page-title">Privacy Policy</h1>
        <p className="page-meta legal-updated">
          Last updated{" "}
          <time dateTime="2026-12-05">December 5, 2026</time>
        </p>
        <p className="page-lede">
          Flux Code is built so your work stays on your computer. This policy
          explains the few times data leaves it, and what you can delete. It
          applies to the desktop app and to this website.
        </p>
        <p className="page-lede">
          No accounts, no analytics and no telemetry. We do not receive your
          chats, files or API keys.
        </p>
      </header>

      <div className="legal-grid">
        <LegalToc items={toc} />

        <article className="legal-body">
          <section id="local">
            <h2>What stays on your computer</h2>
            <p>
              Chats, projects, settings and the files the app works with are
              stored on your computer. API keys are stored in your operating
              system’s credential vault, such as Windows Credential Manager. We
              do not have a copy of your chats, files or keys.
            </p>
            <p>
              Flux Code has no accounts and no sign-in. The app contains no
              analytics, telemetry or advertising, and it does not send usage
              data to us.
            </p>
          </section>

          <section id="provider">
            <h2>What goes to your provider</h2>
            <p>
              When you send a message, Flux Code sends that message and any file
              content the agent needs to answer to the AI provider you selected,
              using your API key. The provider processes that data under its own
              privacy policy and terms. We do not receive, store or process it.
            </p>
            <p>
              Your provider may charge you for the request, and may keep data
              according to its own policies. Choose a provider whose policy you
              accept. Flux Code has no servers that receive your chats or files.
            </p>
          </section>

          <section id="updates">
            <h2>Update checks</h2>
            <p>
              Flux Code contacts GitHub to check for new versions. Like any
              network request, this exposes normal technical data to GitHub,
              such as your IP address, the request time and your app version.
              GitHub handles that data under its own privacy policy. We do not
              add identifying information to the request. If you turn automatic
              updates off in Settings, under About, the app will not check
              automatically.
            </p>
          </section>

          <section id="website">
            <h2>This website</h2>
            <p>
              This website sets no cookies and runs no analytics, advertising or
              tracking scripts. Our hosting provider may keep standard server
              logs, such as IP address, browser type, requested page and time of
              request, for security and to operate the site. We do not use those
              logs to track you across sites.
            </p>
          </section>

          <section id="delete">
            <h2>Deleting your data</h2>
            <ul>
              <li>
                <strong>Chats:</strong> use Delete all chats in Settings.
              </li>
              <li>
                <strong>API keys:</strong> remove the key in the app’s provider
                settings and in your operating system’s credential vault.
              </li>
              <li>
                <strong>The app:</strong> uninstall Flux Code. Project folders
                and files you created stay where they are unless you delete them
                too.
              </li>
              <li>
                <strong>Provider data:</strong> data held by your AI provider is
                controlled by that provider. Contact them to exercise your rights
                there.
              </li>
            </ul>
          </section>

          <section id="children">
            <h2>Children</h2>
            <p>
              Flux Code is not directed to children under 13. We do not knowingly
              collect personal information from children. If you believe a child
              has provided information to us, contact us at{" "}
              <span className="placeholder">[contact email]</span> and we will
              delete it.
            </p>
          </section>

          <section id="changes">
            <h2>Changes to this policy</h2>
            <p>
              We may update this policy as the app changes. We will post the new
              version here and update the date above. Material changes will be
              announced on this site or in the app. Continued use after a change
              means the new policy applies.
            </p>
          </section>

          <section id="contact">
            <h2>Contact</h2>
            <p>
              Questions about this policy:{" "}
              <span className="placeholder">[contact email]</span>. This site and
              Flux Code are operated by{" "}
              <span className="placeholder">[Company name]</span>,{" "}
              <span className="placeholder">[contact address]</span>.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
