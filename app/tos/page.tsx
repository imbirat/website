import type { Metadata } from "next";

import { LegalToc } from "@/components/legal-toc";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "The terms that govern your use of the Flux Code website and official downloads. The source code is open source under the MIT License.",
  path: "/tos",
});

const toc = [
  { id: "what", label: "What Flux Code is" },
  { id: "who", label: "Who may use it" },
  { id: "license", label: "Source code and downloads" },
  { id: "providers", label: "Providers and costs" },
  { id: "files", label: "Files and commands" },
  { id: "output", label: "AI output" },
  { id: "updates", label: "Updates" },
  { id: "beta", label: "Beta software" },
  { id: "warranty", label: "No warranty" },
  { id: "liability", label: "Liability" },
  { id: "termination", label: "Termination and changes" },
  { id: "contact", label: "Governing law and contact" },
];

export default function TermsPage() {
  return (
    <div className="shell page">
      <header>
        <h1 className="page-title">Terms of Service</h1>
        <p className="page-meta legal-updated">
          Last updated{" "}
          <time dateTime="2026-12-05">December 5, 2026</time>
        </p>
        <p className="page-lede">
          These terms cover your use of this website and the official Flux Code
          downloads. The source code is open source under the MIT License. They
          are an agreement between you and{" "}
          <span className="placeholder">[Company name]</span>.
        </p>
      </header>

      <div className="legal-grid">
        <LegalToc items={toc} />

        <article className="legal-body">
          <section id="what">
            <h2>What Flux Code is</h2>
            <p>
              Flux Code is a desktop application that runs on your computer. It
              lets an AI agent read and change files, run commands, build
              projects and preview results, using AI providers and API keys that
              you supply. Flux Code is not an AI model or a hosting service. We
              do not provide the models themselves.
            </p>
          </section>

          <section id="who">
            <h2>Who may use it</h2>
            <p>
              You must be at least 13 years old, or the age of digital consent
              where you live, and legally able to enter into these terms. If you
              are under 18, you need permission from a parent or guardian. If
              you use Flux Code for an organization, you confirm that you have
              authority to agree to these terms for that organization. Use the
              software only on computers you own or are authorized to use.
            </p>
          </section>

          <section id="license">
            <h2>Source code and downloads</h2>
            <p>
              The Flux Code source code is published under the MIT License. That
              license governs your right to use, copy, modify and distribute the
              source code. Nothing in these terms restricts the rights the MIT
              License gives you. If these terms conflict with the MIT License as
              applied to the source code, the MIT License controls for the source
              code.
            </p>
            <p>
              These terms govern your use of this website and any official
              installer or build that we distribute. Official downloads are
              provided as a convenience; you may also build Flux Code from source
              under the MIT License. The Flux Code name and logo are not licensed
              under the MIT License, and you may not use them to present a
              modified build as an official Flux Code release.
            </p>
            <p>
              When using this website or an official download, you agree not to:
            </p>
            <ul>
              <li>
                use them to break the law, infringe rights, distribute malware,
                or access systems without permission;
              </li>
              <li>
                interfere with the operation of the site, attempt to gain
                unauthorized access to it, or overload it;
              </li>
              <li>
                misrepresent a modified build as an official Flux Code release.
              </li>
            </ul>
            <p>
              The software may include third-party open-source components under
              their own licenses. Those licenses continue to apply.
            </p>
          </section>

          <section id="providers">
            <h2>Providers and costs</h2>
            <p>
              You choose your AI provider and supply your own API key. You are
              responsible for the costs that provider charges you, for following
              that provider’s terms and acceptable-use rules, and for keeping
              your API key secure. Activity that uses your key is your
              responsibility.
            </p>
            <p>
              We do not control providers, their models or their availability. A
              provider may change, limit or withdraw access at any time, and
              Flux Code may stop working with that provider as a result. Your
              use of a provider is between you and that provider.
            </p>
          </section>

          <section id="files">
            <h2>Files and commands</h2>
            <p>
              Flux Code can read, create, change and delete files and folders,
              and can run commands on your computer. You are responsible for
              reviewing what the agent proposes before you approve it, for
              keeping backups of your work and important data, and for the
              consequences of commands and file changes you approve.
            </p>
            <p>
              Ask mode requires your approval before commands and file changes.
              Full access mode removes those prompts. Use Full access only when
              you understand the risk and have backups. Do not use Flux Code on
              a computer or account you are not authorized to use, and follow
              your employer’s policies.
            </p>
          </section>

          <section id="output">
            <h2>AI output</h2>
            <p>
              AI output can be wrong, incomplete or out of date. It is not
              professional advice. Check code, commands and other output before
              you rely on it. We do not guarantee that Flux Code will produce a
              particular result, that generated code is secure, or that a
              project will work.
            </p>
          </section>

          <section id="updates">
            <h2>Updates</h2>
            <p>
              Flux Code checks GitHub for new versions and can download and
              install them. Updates may add, change or remove features and may
              update these terms. You can turn automatic updates off in Settings,
              under About. If you turn updates off, you are responsible for
              installing security fixes and other updates yourself.
            </p>
          </section>

          <section id="beta">
            <h2>Beta software</h2>
            <p>
              Flux Code is in beta. It may contain bugs, lose or corrupt data,
              change without notice, or be discontinued. Back up your work and
              test changes before relying on them. Features described on this
              site may change before a stable release.
            </p>
          </section>

          <section id="warranty">
            <h2>No warranty</h2>
            <p>
              Flux Code is provided “as is” and “as available”. To the fullest
              extent the law allows, we disclaim all warranties, express or
              implied, including merchantability, fitness for a particular
              purpose, non-infringement, and uninterrupted or error-free
              operation. Some jurisdictions do not allow certain exclusions, so
              some of these may not apply to you.
            </p>
          </section>

          <section id="liability">
            <h2>Liability</h2>
            <p>
              To the fullest extent the law allows, we are not liable for
              indirect, incidental, special, consequential or punitive damages,
              or for lost profits, lost data, lost work, provider charges or
              business interruption, arising from your use of Flux Code. Our
              total liability for any claim relating to Flux Code is limited to
              the greater of the amount you paid us for Flux Code in the twelve
              months before the claim, or USD 50.
            </p>
            <p>
              These limits do not apply where the law does not allow them to be
              limited. If a provision of these terms is found unenforceable, the
              rest remains in effect.
            </p>
          </section>

          <section id="termination">
            <h2>Termination and changes</h2>
            <p>
              You may stop using Flux Code at any time by uninstalling it. We
              may suspend or end your access to this website or the official
              downloads if you breach these terms or use them in a way that
              creates risk for us or others. Ending these terms does not revoke
              rights granted to you under the MIT License for source code you
              already have.
            </p>
            <p>
              Sections that by their nature should survive termination,
              including disclaimers and liability limits, will survive.
            </p>
            <p>
              We may change these terms. If we make a material change, we will
              update the date above and provide notice on this site or in the
              app. Continued use after the change means you accept the updated
              terms.
            </p>
          </section>

          <section id="contact">
            <h2>Governing law and contact</h2>
            <p>
              These terms are governed by the laws of{" "}
              <span className="placeholder">[governing law]</span>, without
              regard to conflict-of-law rules. Courts in{" "}
              <span className="placeholder">[jurisdiction]</span> have exclusive
              jurisdiction, except where consumer law gives you the right to go
              elsewhere. Nothing in these terms limits rights you have under
              mandatory law. Together with the Privacy Policy, these terms are
              the entire agreement between you and us about Flux Code.
            </p>
            <p>
              Questions about these terms:{" "}
              <span className="placeholder">[contact email]</span>.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
