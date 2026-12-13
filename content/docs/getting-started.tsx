import type { DocGuide } from "@/lib/docs";
import Link from "next/link";
import { downloadUrl, githubReleasesUrl, hasRepository } from "@/lib/site";
import { Callout, Label, Prompt, Steps } from "@/components/docs/kit";

export const gettingStarted: DocGuide = {
  slug: "getting-started",
  title: "Getting Started",
  description: "From the installer to your first conversation with an agent in your own project folder.",
  sections: [
    {
      id: "what-is-flux-code",
      title: "What is Flux Code?",
      body: (
        <>
          <p>
            Flux Code is an AI coding agent for Windows. You open a project folder, describe what you want, and the agent works directly in that
            folder: it reads, creates and edits files, runs terminal commands and shows you the result, with the AI provider you choose.
          </p>
          <p>
            It is a desktop application, not a chat window in a browser. Conversations are stored on your computer and your requests go directly
            to the provider you connect. There are no Flux Code accounts to create.
          </p>
          <h3>What it can do</h3>
          <ul>
            <li>
              <strong>Work with your files.</strong> Read, create, edit and organize files in your project folder.
            </li>
            <li>
              <strong>Run commands.</strong> Install dependencies, execute scripts and start development servers in the built-in terminal.
            </li>
            <li>
              <strong>Preview the result.</strong> Open localhost applications and local HTML files in the built-in browser.
            </li>
            <li>
              <strong>Stay organized.</strong> Automatic task lists, checkpoints, file diffs and project-aware conversations.
            </li>
          </ul>
          <h3>You stay in control</h3>
          <p>
            Your permission mode decides whether the agent asks before it acts. With <Label>Ask for permissions</Label> you review each command and
            file change on an approval card. <Label>Full access</Label> lets the agent work without prompts. The{" "}
            <Link href="/docs/permissions">Permissions</Link> guide explains both.
          </p>
          <Callout title="Bring your own API key">
            Flux Code does not include model access. Add an API key from a provider you already use, such as Anthropic, OpenAI or Google Gemini,
            and that provider bills you for usage.
          </Callout>
        </>
      ),
    },
    {
      id: "system-requirements",
      title: "System requirements",
      body: (
        <>
          <p>Flux Code needs three things:</p>
          <ul>
            <li>
              <strong>Windows 10 or Windows 11 (64-bit).</strong> Flux Code is a Windows desktop app; other operating systems are not supported.
            </li>
            <li>
              <strong>An API key</strong> from Anthropic, OpenAI, Google Gemini, Groq, OpenRouter or Nvidia, or from a custom provider.
            </li>
            <li>
              <strong>An internet connection</strong> to download the app, check for updates and reach your AI provider.
            </li>
          </ul>
          <p>The app, your files and your conversations stay on your computer. Only the requests to your provider need the network.</p>
        </>
      ),
    },
    {
      id: "download-and-installation",
      title: "Download and installation",
      body: (
        <>
          <p>
            The installer is published on the <Link href="/download">download page</Link>
            {githubReleasesUrl ? (
              <>
                {" "}
                and on{" "}
                <a href={githubReleasesUrl} target="_blank" rel="noopener noreferrer">
                  GitHub Releases
                </a>
              </>
            ) : null}
            .
          </p>
          {downloadUrl ? null : (
            <Callout kind="note" title="Not released yet">
              Until the first public release is published, download buttons read <Label>Coming Soon</Label> and nothing can be installed. This
              guide describes the steps from that first release.
            </Callout>
          )}
          <Steps
            steps={[
              { title: "Get the installer", body: <>Open the download page and choose Download for Windows.</> },
              { title: "Run it", body: <>Start the downloaded installer and follow its prompts.</> },
              { title: "Launch Flux Code", body: <>Start the app from Windows once the installer finishes.</> },
            ]}
          />
          {hasRepository ? (
            <p>
              Flux Code checks the project&apos;s GitHub Releases for a newer version and offers it from the app. You can also download the
              latest installer by hand; the <Link href="/changelog">changelog</Link> lists every release with its notes.
            </p>
          ) : null}
        </>
      ),
    },
    {
      id: "first-launch",
      title: "First launch",
      body: (
        <>
          <p>A first session takes a few minutes to set up. Keep your API key at hand.</p>
          <Steps
            steps={[
              {
                title: "Add an API key",
                body: (
                  <>
                    Open <Label>Settings</Label>, choose <Label>Providers</Label> and select <Label>Add API key</Label> next to your provider. The
                    Providers guide shows every step.
                  </>
                ),
              },
              {
                title: "Choose your models",
                body: <>Decide which of the provider&apos;s models appear in the composer. One model is enough to start.</>,
              },
              {
                title: "Open a project",
                body: <>Choose an existing project folder, or let Flux Code create a new one from the working folder selector in the title bar.</>,
              },
              {
                title: "Pick a permission mode",
                body: (
                  <>
                    Keep <Label>Ask for permissions</Label> for your first sessions, so nothing runs before you have seen it.
                  </>
                ),
              },
              {
                title: "Describe a task",
                body: <>Write what you want in plain language and send it. The agent plans the work and asks for approval where needed.</>,
              },
            ]}
          />
          <p>A good first request lets you watch all of it at once:</p>
          <Prompt>Explain how this project is structured, then start the dev server so I can open it in the browser panel.</Prompt>
          <p>
            Read each approval card before you choose <Label>Allow once</Label>, <Label>Allow for this chat</Label> or <Label>Deny</Label>. When
            the task is done, review the changed files in the Changes panel.
          </p>
        </>
      ),
    },
  ],
};
