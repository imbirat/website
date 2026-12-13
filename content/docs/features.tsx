import type { DocGuide } from "@/lib/docs";
import { Callout, CodeBlock, Prompt, Steps } from "@/components/docs/kit";

/**
 * Features guide. Capability wording follows the feature descriptions on the
 * home page; see DECISIONS.md for what to verify against the released app.
 */
const fluxExample = `# Coffee shop site

Stack: TypeScript, Tailwind CSS, Vite.

## Commands
- npm run dev starts the dev server.
- npm run build must pass before done.

## Conventions
- kebab-case file names.
- Components live in src/components.
`;

const terminalExample = `> npm run dev

  VITE  ready in 412 ms

  Local:   http://localhost:5173/
`;

const commandList: ReadonlyArray<string> = ["/plan", "/init", "/compact", "/settings"];

export const featuresGuide: DocGuide = {
  slug: "features",
  title: "Features",
  description: "How a task runs from the first message to the review, and the tools that keep long sessions under control.",
  sections: [
    {
      id: "agent-workflow",
      title: "Agent workflow",
      body: (
        <>
          <p>
            A task in Flux Code runs as a loop: you describe what you want, the agent plans the work and carries it out, and you look at
            the result. For a small change that is one message and one file; for a large one it is a task list with commands, approvals and
            a checkpoint in between.
          </p>
          <Steps
            steps={[
              {
                title: "Describe the task",
                body: (
                  <>
                    Write what you want in the composer, in plain words. If you know which files matter, name them with <code>@</code> so
                    the agent starts there.
                  </>
                ),
              },
              {
                title: "The agent plans",
                body: <>For a larger task, the agent breaks the work into a task list. You can follow it while the work is done, item by item.</>,
              },
              {
                title: "The agent works",
                body: (
                  <>
                    It reads and edits files in your project, runs commands and checks their output. In Ask for permissions it shows an
                    approval card before a command or a file change.
                  </>
                ),
              },
              {
                title: "You review",
                body: (
                  <>
                    The Changes panel lists the modified files with their diffs, the browser panel shows the result, and a checkpoint takes the
                    files back if needed.
                  </>
                ),
              },
            ]}
          />
          <p>
            The agent works with what it has read of your project. A specific request saves steps, and every step you do not need saves
            tokens at your provider.
          </p>
          <Callout title="Two short notations in the composer">
            Type <code>@</code> to mention a file from the project. Type <code>/</code> to see the commands the composer offers, such as{" "}
            {commandList.map((command, i) => (
              <span key={command}>
                {i > 0 ? ", " : null}
                <code>{command}</code>
              </span>
            ))}
            .
          </Callout>
        </>
      ),
    },
    {
      id: "plan-mode",
      title: "Plan mode",
      body: (
        <>
          <p>
            Plan mode creates a plan before modifying project files. Use it for tasks that touch many files, or when you want to see the
            approach before anything is carried out.
          </p>
          <Steps
            steps={[
              { title: "Switch to plan mode", body: <>Type /plan in the composer to start the task in plan mode.</> },
              { title: "Describe the task", body: <>The agent looks at the project and works out a plan. Project files are not changed during planning.</> },
              {
                title: "Review the plan",
                body: (
                  <>
                    Read the steps. Choose <code>Keep planning</code> to change the approach, or <code>Build this plan</code> to let the
                    agent carry it out.
                  </>
                ),
              },
            ]}
          />
          <p>
            Plan mode covers the planning step. Once a plan is approved, commands and file changes follow your permission mode as usual: in
            Ask for permissions you still see an approval card before a command runs.
          </p>
        </>
      ),
    },
    {
      id: "browser-preview",
      title: "Browser preview",
      body: (
        <>
          <p>
            The built-in browser shows localhost applications and local HTML files next to the conversation, so you see the result without
            leaving Flux Code.
          </p>
          <ul>
            <li>
              <strong>Local apps.</strong> When a development server is running, open its localhost address in the browser panel to view the
              app.
            </li>
            <li>
              <strong>HTML files.</strong> Open an HTML file from your project to preview it as a page.
            </li>
            <li>
              <strong>After a change.</strong> Development servers usually refresh the page when a file changes, so the preview follows the
              work of the agent.
            </li>
          </ul>
          <p>The browser panel is built for pages on your own machine. To look at a site that is already online, use your everyday browser.</p>
          <Prompt>Start the dev server for this project and open the site in the browser panel.</Prompt>
        </>
      ),
    },
    {
      id: "terminal",
      title: "Terminal",
      body: (
        <>
          <p>
            The built-in terminal runs inside Flux Code. You see each command the agent runs together with its live output, so you can
            tell what was done and when a step fails.
          </p>
          <ul>
            <li>
              <strong>Commands from the agent.</strong> Each appears in the conversation with a status and its output, from installing a
              package to a build script.
            </li>
            <li>
              <strong>Development servers.</strong> A dev server keeps running while you work, and its address appears in the output.
            </li>
            <li>
              <strong>Approvals.</strong> In Ask for permissions the agent asks before it runs a command. The Permissions guide shows how to
              read the card.
            </li>
          </ul>
          <CodeBlock file="Terminal" code={terminalExample} />
          <Callout kind="caution" title="Read before you allow">
            A command can delete files, change your system or reach the network. On an approval card, read the command itself and not only
            the title.
          </Callout>
        </>
      ),
    },
    {
      id: "todo-list",
      title: "Todo list",
      body: (
        <>
          <p>
            For a larger task the agent keeps a task list. It shows what is planned, what is in progress and what is done, so you can see
            how far a task is at a glance.
          </p>
          <ul>
            <li>
              <strong>Follow the work.</strong> Items move from pending to in progress to done while the agent works. A stalled item is a
              good moment to read the last message.
            </li>
            <li>
              <strong>Steer early.</strong> If a step goes the wrong way, say so in the conversation while the agent is on it. A correction
              early costs less than a repair afterwards.
            </li>
            <li>
              <strong>Split big wishes.</strong> One list per goal reads better than one list for the whole application. Ask for a part of
              the work, look at it, then ask for the next.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "checkpoints",
      title: "Checkpoints",
      body: (
        <>
          <p>
            Checkpoints let you restore previous file states after the agent changes them. Each checkpoint is listed with a name and a
            time, and <code>Restore</code> brings the files back to that state.
          </p>
          <ul>
            <li>
              <strong>Named after what happened.</strong> Checkpoints are taken at points in a session, such as its start, before a command
              runs or after a file is created, and are named accordingly.
            </li>
            <li>
              <strong>Restoring.</strong> Choose Restore next to a checkpoint to bring the files back to that state. Look at the Changes panel
              first if you are unsure which files were touched.
            </li>
          </ul>
          <p>Checkpoints are the quick way back. For a history you can search and branch, keep using version control.</p>
          <Callout kind="caution" title="Not a backup">
            A checkpoint is not a backup. Keep your project in Git as well, so your history does not depend on the app.
          </Callout>
        </>
      ),
    },
    {
      id: "flux-md",
      title: "FLUX.md",
      body: (
        <>
          <p>
            FLUX.md is a file in the root of your project with instructions for the agent working in that project. Flux Code reads it as
            project memory, so you do not have to repeat the same points in every conversation.
          </p>
          <Steps
            steps={[
              {
                title: "Create the file",
                body: <>Run /init in the composer to have the agent draft a FLUX.md for your project, or create the file by hand in the project root.</>,
              },
              {
                title: "Write what matters",
                body: <>Note the stack, the commands that build and test the project, and the conventions the agent should keep.</>,
              },
              {
                title: "Keep it short",
                body: <>The file is read each time the agent uses it. Leave out what can be read from the code.</>,
              },
            ]}
          />
          <CodeBlock file="FLUX.md" lang="md" code={fluxExample} />
          <p>
            Because FLUX.md is a plain file, you can commit it with the project, edit it in any editor and review the changes like code.
          </p>
          <Callout kind="note" title="Keep secrets out">
            What the agent reads can be sent to your provider as context. Do not put API keys or passwords in FLUX.md.
          </Callout>
        </>
      ),
    },
  ],
};
