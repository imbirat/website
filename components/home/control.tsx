import type { ReactNode } from "react";
import { Eye, HardDrive, KeyRound, Send, ShieldCheck, User, Zap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import siteConfig from "@/site.config";
import { AgentMessage, ChatPanel, UserMessage } from "@/components/product/conversation";
import { ApprovalCard } from "@/components/product/execution";
import { AppWindow, Composer } from "@/components/product/shell";

function IconBox({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-raised text-secondary">
      {children}
    </span>
  );
}

const choices: ReadonlyArray<[string, string]> = [
  ["Allow once", "Approve this request only."],
  ["Allow for this chat", "Approve it for the rest of the conversation."],
  ["Deny", "Decline. Nothing runs."],
];

const privacy: ReadonlyArray<{ icon: ReactNode; title: string; text: string }> = [
  {
    icon: <HardDrive className="h-4 w-4" />,
    title: "Conversations stay on your device",
    text: "Chats and project history are stored locally on your computer, not on Flux Code servers.",
  },
  {
    icon: <KeyRound className="h-4 w-4" />,
    title: "API keys in the credential vault",
    text: "Keys are kept in the secure credential store of your operating system.",
  },
  {
    icon: <User className="h-4 w-4" />,
    title: "No Flux Code accounts",
    text: "There is nothing to sign up for and no account to create.",
  },
  {
    icon: <Send className="h-4 w-4" />,
    title: "A direct line to your provider",
    text: "Messages, and the project content they need, go from your computer straight to the AI provider you selected.",
  },
];

/** The telemetry claim is only made when the released app really ships without it. */
const telemetryNote: { icon: ReactNode; title: string; text: string } | null = siteConfig.product.telemetry
  ? null
  : { icon: <Eye className="h-4 w-4" />, title: "No analytics or telemetry", text: "The application does not include usage tracking." };

export function ControlSection() {
  const facts = [...privacy.slice(0, 3), ...(telemetryNote ? [telemetryNote] : []), privacy[3]];

  return (
    <Section id="control">
      <SectionHeading
        title="Powerful automation. You stay in control."
        description="Flux Code can plan, edit and run things on its own. You decide how much it may do without asking."
      />

      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-4 lg:col-span-6">
          <Reveal>
            <article className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <IconBox>
                  <ShieldCheck className="h-[18px] w-[18px]" />
                </IconBox>
                <h3 className="text-xl font-semibold tracking-[-0.02em]">Ask for permissions</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-secondary">
                Before Flux Code runs a command or changes a file, it shows you what it is about to do and waits for your decision.
              </p>
              <dl className="mt-5 grid gap-3 sm:grid-cols-3">
                {choices.map(([name, text]) => (
                  <div key={name} className="rounded-lg border border-border bg-surface p-3">
                    <dt className="text-xs font-medium text-foreground">{name}</dt>
                    <dd className="mt-1 text-xs leading-relaxed text-secondary">{text}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </Reveal>
          <Reveal delay={0.08}>
            <article className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <IconBox>
                  <Zap className="h-[18px] w-[18px]" />
                </IconBox>
                <h3 className="text-xl font-semibold tracking-[-0.02em]">Full access</h3>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-secondary">
                Turn off individual prompts for trusted tasks. The agent runs commands and edits files without asking, so
                use it on projects where that is safe.
              </p>
              <p className="mt-4 rounded-lg border border-border bg-surface p-3 text-xs leading-relaxed text-secondary">
                Full access does not remove risk: a command can still delete files or publish something. Review changes and
                checkpoints afterwards.
              </p>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="lg:col-span-6">
          <AppWindow
            label="Flux Code waiting for a decision on running npm install zustand, with Allow once, Allow for this chat and Deny as choices."
            className="h-[400px] shadow-[0_40px_120px_-50px_rgba(255,255,255,0.2)]"
          >
            <ChatPanel title="Wire up cart badge" footer={<Composer contextPercent={54} mode="Ask for permissions" />}>
              <UserMessage>Add the cart count to the header.</UserMessage>
              <AgentMessage>
                <p>I need a state library for the cart. zustand keeps it small.</p>
                <ApprovalCard command="npm install zustand" note="Installs zustand and updates package.json and the lockfile." />
              </AgentMessage>
            </ChatPanel>
          </AppWindow>
        </Reveal>
      </div>

      <div className="mt-20 grid gap-10 sm:mt-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <h3 className="text-2xl font-semibold tracking-[-0.02em]">Where your data lives</h3>
          <p className="mt-3 text-sm leading-relaxed text-secondary">
            Your work stays on your machine and goes only where you send it.
          </p>
        </Reveal>
        <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8">
          {facts.map((fact, index) => (
            <Reveal key={fact.title} delay={index * 0.05} className="flex gap-4">
              <span className="mt-0.5 text-secondary">{fact.icon}</span>
              <div>
                <dt className="text-sm font-medium text-foreground">{fact.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-secondary">{fact.text}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}
