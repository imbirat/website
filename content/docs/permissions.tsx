import type { DocGuide } from "@/lib/docs";
import { Callout, Label } from "@/components/docs/kit";

/**
 * Permissions guide. The two modes and the three choices on an approval card
 * are the ones shown on this site; see DECISIONS.md for what to verify against
 * the released app.
 */
export const permissionsGuide: DocGuide = {
  slug: "permissions",
  title: "Permissions",
  description: "Choose how much the agent may do without asking, and how to read an approval card before you decide.",
  sections: [
    {
      id: "ask-for-permissions",
      title: "Ask for permissions",
      body: (
        <>
          <p>
            <Label>Ask for permissions</Label> is the careful mode and the right choice for your first sessions. Before the agent runs a
            command or changes a file, it pauses and shows you an approval card. Nothing happens until you choose.
          </p>
          <p>
            The mode costs a decision per step and buys you the chance to catch a wrong turn before it touches your project. Keep it on while
            you get to know the agent, and for any project you would not want changed by surprise.
          </p>
          <p>
            You choose the mode in the composer, and the current mode is shown there for as long as the conversation lasts.
          </p>
        </>
      ),
    },
    {
      id: "full-access",
      title: "Full access",
      body: (
        <>
          <p>
            <Label>Full access</Label> turns the prompts off. The agent runs commands and edits files without asking, which is what you want
            for long tasks in a project you trust.
          </p>
          <p>
            It does not make a command safer. A command can still delete files or publish something, and a wrong turn in Full access happens
            at once, without a card to stop it. Use it on projects where that is an acceptable risk.
          </p>
          <Callout kind="caution" title="Review afterwards">
            In Full access, checking is something you do afterwards. Look at the files the agent touched in the Changes panel and use a
            checkpoint to go back if something went wrong.
          </Callout>
        </>
      ),
    },
    {
      id: "understanding-approval-cards",
      title: "Understanding approval cards",
      body: (
        <>
          <p>
            An approval card shows what the agent wants to do, for example the command it is about to run, with a short note on what the step
            affects. Read it before you choose.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col" className="w-36">
                  Choice
                </th>
                <th scope="col">Effect</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <Label>Allow once</Label>
                </td>
                <td>Approve this request only. The next request gets a card of its own.</td>
              </tr>
              <tr>
                <td>
                  <Label>Allow for this chat</Label>
                </td>
                <td>Approve it for the rest of the conversation.</td>
              </tr>
              <tr>
                <td>
                  <Label>Deny</Label>
                </td>
                <td>Decline. Nothing runs.</td>
              </tr>
            </tbody>
          </table>
          <p>Three things to look at on every card:</p>
          <ul>
            <li>
              <strong>The command or file path.</strong> Look at the text itself, not only at the title of the card.
            </li>
            <li>
              <strong>The note.</strong> It says which files change or what a command does. A vague note is a reason to ask first.
            </li>
            <li>
              <strong>The timing.</strong> A command is fine on its own and still wrong at this point of the task.
            </li>
          </ul>
          <p>
            After <Label>Deny</Label>, nothing runs. Tell the agent in plain words how you want the step done instead, or end the task.
          </p>
          <Callout kind="caution" title="Allow for this chat lasts">
            <Label>Allow for this chat</Label> covers the rest of the conversation, not only this moment. Keep it for actions you have already
            seen and understood.
          </Callout>
        </>
      ),
    },
    {
      id: "safe-usage-practices",
      title: "Safe usage practices",
      body: (
        <>
          <p>The agent works on real files with real commands. A few habits keep that comfortable:</p>
          <ul>
            <li>
              <strong>Start in Ask for permissions.</strong> Switch to Full access only once you have seen how the agent works in a project.
            </li>
            <li>
              <strong>Open only projects you trust.</strong> A repository you did not write can contain text that tries to steer an agent.
              Read what it asks to run before you allow it.
            </li>
            <li>
              <strong>Keep your project in version control.</strong> Commit before a long task. Git gives you a way back that does not depend
              on the app.
            </li>
            <li>
              <strong>Protect your secrets.</strong> Files the agent reads to do its job can end up in the context sent to your provider. Keep
              API keys and passwords out of the project, or in files the agent does not need.
            </li>
            <li>
              <strong>Mind the cost.</strong> Every message and every step uses tokens at your provider. Long sessions on a large project
              cost more; check your provider&apos;s usage page from time to time.
            </li>
          </ul>
          <Callout kind="risk" title="Full access on an unfamiliar project">
            Do not use Full access in a repository you have just cloned, or in a folder that contains files you cannot afford to lose.
          </Callout>
        </>
      ),
    },
  ],
};
