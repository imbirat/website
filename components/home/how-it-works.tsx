import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { AgentMessage, UserMessage } from "@/components/product/conversation";
import { TodoList } from "@/components/product/panels";

type Step = { title: string; text: string; preview: ReactNode };

const buildTodos = [
  { text: "Set up the project", state: "done" },
  { text: "Create the landing page", state: "active" },
  { text: "Add the menu section", state: "pending" },
] as const;

const folders: ReadonlyArray<[string, boolean]> = [
  ["coffee-shop", true],
  ["notes-app", false],
  ["portfolio-api", false],
];

/** Small framed previews, one per step. */
function StepFrame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div role="img" aria-label={label} className="min-h-full flex-1 overflow-hidden rounded-xl border border-border bg-surface">
      {children}
    </div>
  );
}

const steps: Step[] = [
  {
    title: "Connect your AI",
    text: "Add an API key from your preferred AI provider and select a model.",
    preview: (
      <StepFrame label="Provider settings with Anthropic connected and OpenAI waiting for an API key.">
        <div className="flex h-full flex-col gap-2 p-3">
          <span className="flex h-10 items-center gap-2.5 rounded-lg border border-[#262626] bg-[#151515] px-3">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-foreground text-[10px] font-semibold text-background">A</span>
            <span className="text-xs font-medium text-foreground">Anthropic</span>
            <span className="ml-auto flex items-center gap-1.5 font-mono text-[10.5px] text-muted">
              <Check className="h-3 w-3" />
              Connected
            </span>
          </span>
          <span className="flex h-10 items-center gap-2.5 rounded-lg border border-[#262626] bg-[#080808] px-3">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#262626] bg-[#151515] text-[10px] font-semibold text-secondary">O</span>
            <span className="text-xs font-medium text-foreground">OpenAI</span>
            <span className="ml-auto rounded-md border border-[#262626] px-2 py-1 text-[11px] text-secondary">Add API key</span>
          </span>
          <span className="mt-auto flex h-8 items-center gap-2 px-1 font-mono text-[11px] text-muted">
            <span className="text-secondary">claude-sonnet-4-5</span>
            <span className="ml-auto">Default model</span>
          </span>
        </div>
      </StepFrame>
    ),
  },
  {
    title: "Open your project",
    text: "Choose an existing project folder or let Flux Code create a new project folder.",
    preview: (
      <StepFrame label="Folder picker listing three projects, with coffee-shop selected.">
        <div className="flex h-full flex-col p-3">
          <p className="px-1 font-mono text-[10.5px] text-muted">C:\Projects</p>
          <ul className="mt-2 flex flex-1 flex-col gap-1">
            {folders.map(([name, active]) => (
              <li
                key={name}
                className={
                  "flex h-8 items-center rounded-md px-2.5 font-mono text-[11px] " + (active ? "bg-[#151515] text-foreground" : "text-secondary")
                }
              >
                {name}
                {active ? <Check className="ml-auto h-3.5 w-3.5" /> : null}
              </li>
            ))}
          </ul>
          <span className="flex h-8 items-center rounded-md border border-[#262626] px-2.5 text-[11px] text-secondary">New project folder</span>
        </div>
      </StepFrame>
    ),
  },
  {
    title: "Start building",
    text: "Describe what you want. Flux Code can plan, create files, execute commands, and preview the result.",
    preview: (
      <StepFrame label="Chat where the user asks for a coffee shop landing page and the agent works through a task list.">
        <div className="flex h-full flex-col gap-3 p-3">
          <UserMessage>Build me a modern landing page for a coffee shop.</UserMessage>
          <AgentMessage>
            <TodoList items={buildTodos} />
          </AgentMessage>
        </div>
      </StepFrame>
    ),
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <SectionHeading title="From idea to working software." description="Three steps, and the agent is working in your project." />
      <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
        {steps.map((step, index) => (
          <li key={step.title} className="flex flex-col">
            <Reveal className="flex flex-1 flex-col">
              <div className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-card font-mono text-sm tabular-nums text-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {index < steps.length - 1 ? (
                  <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
                ) : null}
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.02em]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">{step.text}</p>
              <div className="mt-6 flex min-h-[180px] flex-1">{step.preview}</div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
