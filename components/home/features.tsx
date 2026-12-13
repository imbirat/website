import type { ReactNode } from "react";
import { AppWindow as AppWindowIcon, Boxes, FolderOpen, History, ListChecks, ShieldCheck, Terminal, Zap } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import { AgentMessage } from "@/components/product/conversation";
import { ApprovalCard, DiffCard, TerminalCard } from "@/components/product/execution";
import { BrowserPanel, FileTree, MiniSite, TodoList } from "@/components/product/panels";
import { ProviderRow, providers } from "@/components/product/providers";

function IconBox({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-raised text-secondary">
      {children}
    </span>
  );
}

type FeatureTitleProps = { index: string; icon: ReactNode; title: string; children: ReactNode };

function FeatureTitle({ index, icon, title, children }: FeatureTitleProps) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <IconBox>{icon}</IconBox>
        <span className="font-mono text-xs text-secondary">{index}</span>
      </div>
      <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] sm:text-2xl">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">{children}</p>
    </div>
  );
}

type FeatureCardProps = {
  index: string;
  icon: ReactNode;
  title: string;
  description: string;
  children: ReactNode;
  /** The preview sits flush inside the card instead of in its own bordered panel. */
  flush?: boolean;
};

function FeatureCard({ index, icon, title, description, children }: FeatureCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors duration-300 hover:border-[#404040]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <FeatureTitle index={index} icon={icon} title={title}>
          {description}
        </FeatureTitle>
        <div className="mt-6 flex flex-1 flex-col">{children}</div>
      </div>
    </article>
  );
}

const headerDiff = [
  { kind: "ctx", text: "export function Header() {", number: 1 },
  { kind: "del", text: "  <header className=\"px-6 py-4\">", number: 2 },
  { kind: "add", text: "  <header", number: 3 },
  { kind: "add", text: "    className=\"sticky top-0 z-50 bg-white/85", number: 4 },
  { kind: "add", text: "      border-b backdrop-blur-md\"", number: 5 },
  { kind: "ctx", text: "    <Link href=\"/\">Harbor Roasters</Link>", number: 6 },
  { kind: "ctx", text: "  </header>", number: 7 },
  { kind: "ctx", text: "}", number: 8 },
] as const;

const workflowTodos = [
  { text: "Add product grid", state: "done" },
  { text: "Wire up cart badge", state: "done" },
  { text: "Style the checkout form", state: "active" },
  { text: "Add form validation", state: "pending" },
] as const;

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-[#262626] bg-[#151515] px-2 py-1 font-mono text-[10.5px] text-secondary">
      {children}
    </span>
  );
}

function ModeRow({ active, icon, name, note }: { active?: boolean; icon: ReactNode; name: string; note: string }) {
  return (
    <span
      className={cn(
        "flex items-center gap-2.5 rounded-lg border px-3 py-2.5",
        active ? "border-[#3f3f46] bg-[#151515]" : "border-[#262626] bg-[#080808]",
      )}
    >
      <span className={cn("shrink-0", active ? "text-foreground" : "text-muted")}>{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-xs font-medium text-foreground">{name}</span>
        <span className="block truncate text-[10.5px] text-muted">{note}</span>
      </span>
      <span
        aria-hidden="true"
        className={cn("flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border", active ? "border-foreground" : "border-[#3f3f46]")}
      >
        <span className={cn("h-1.5 w-1.5 rounded-full", active ? "bg-foreground" : "bg-transparent")} />
      </span>
    </span>
  );
}

/** The six features, in three different layouts. */
export function Features() {
  const connected = providers.filter((provider) => provider.connected);
  const listed = [...connected, providers[providers.length - 1]];

  return (
    <Section id="features">
      <SectionHeading
        title="Everything you need to build with AI."
        description="A complete AI-powered development environment designed to work with your local projects."
      />

      {/* 1. Split band: text beside a large preview. */}
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <FeatureTitle index="01" icon={<FolderOpen className="h-[18px] w-[18px]" />} title="AI that works on your computer">
            Flux Code can read, create, edit, and organize files directly in your project folders.
          </FeatureTitle>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-7">
          <div
            role="img"
            aria-label="Project file tree next to a diff of Header.tsx that makes the header sticky, followed by a summary from the agent."
            className="overflow-hidden rounded-2xl border border-border bg-surface"
          >
            <div className="grid gap-3 p-3 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] sm:p-4">
              <FileTree
                title="coffee-shop"
                nodes={[
                  { name: "src", depth: 0, kind: "folder" },
                  { name: "components", depth: 1, kind: "folder" },
                  { name: "Header.tsx", depth: 2, status: "edited", active: true },
                  { name: "Footer.tsx", depth: 2 },
                  { name: "pages", depth: 1, kind: "folder" },
                  { name: "index.tsx", depth: 2, status: "new" },
                  { name: "package.json", depth: 0 },
                ]}
              />
              <DiffCard className="hidden md:flex md:flex-col" file="src/components/Header.tsx" additions={3} deletions={1} lines={headerDiff} />
            </div>
            <div className="border-t border-[#1c1c1c] px-4 py-3">
              <AgentMessage>
                Made the header sticky and added a blurred background. Also created <span className="text-foreground">index.tsx</span> for the
                home page.
              </AgentMessage>
            </div>
          </div>
        </Reveal>
      </div>

      {/* 2, 3, 4. Three cards side by side. */}
      <div className="mt-8 grid lg:mt-14 lg:grid-cols-3 lg:gap-6">
        <Reveal>
          <FeatureCard
            index="02"
            icon={<Boxes className="h-[18px] w-[18px]" />}
            title="Bring your own AI provider"
            description="Connect your preferred provider and choose the models you want to use."
          >
            <div
              role="img"
              aria-label="Provider list with Anthropic, OpenAI and Google Gemini connected and Custom waiting for an API key."
              className="flex flex-1 flex-col overflow-hidden border border-border bg-surface"
            >
              <p className="border-b border-[#1c1c1c] px-3 py-2 text-[11px] font-medium text-secondary">Providers</p>
              <div className="flex flex-1 flex-col gap-0.5 p-1.5">
                {listed.map((provider) => (
                  <ProviderRow
                    key={provider.name}
                    name={provider.name}
                    connected={provider.connected}
                    count={provider.models.length}
                    className="flex-1"
                  />
                ))}
              </div>
            </div>
          </FeatureCard>
        </Reveal>
        <Reveal delay={0.08}>
          <FeatureCard
            index="03"
            icon={<Terminal className="h-[18px] w-[18px]" />}
            title="Full terminal integration"
            description="Run commands, install dependencies, execute scripts, and start development servers."
          >
            <div
              role="img"
              aria-label="Terminal card for npm run build that finished without errors."
              className="flex flex-1 flex-col"
            >
              <TerminalCard
                flush
                title="Ran npm run build"
                command="npm run build"
                status="exited"
                className="min-h-[176px]"
                lines={[
                  { text: "> coffee-shop@0.4.2 build", tone: "dim" },
                  { text: "> vite build", tone: "dim" },
                  { text: "building for production...", tone: "default" },
                  { text: "dist/index.html  0.46 kB", tone: "default" },
                  { text: "built in 1.2s", tone: "bright" },
                ]}
              />
            </div>
          </FeatureCard>
        </Reveal>
        <Reveal delay={0.16}>
          <FeatureCard
            index="04"
            icon={<AppWindowIcon className="h-[18px] w-[18px]" />}
            title="Built-in browser preview"
            description="Preview localhost applications and local HTML files without leaving Flux Code."
          >
            <div
              role="img"
              aria-label="Built-in browser showing the local coffee shop site at localhost:5173"
              data-crop
              className="relative h-[240px] lg:h-auto lg:min-h-[200px] lg:flex-1"
            >
              <BrowserPanel className="absolute inset-0">
                <MiniSite />
              </BrowserPanel>
            </div>
          </FeatureCard>
        </Reveal>
      </div>

      {/* 5, 6. Two wider cards. */}
      <div className="mt-4 grid lg:mt-6 lg:grid-cols-2 lg:gap-6">
        <Reveal>
          <FeatureCard
            index="05"
            icon={<ShieldCheck className="h-[18px] w-[18px]" />}
            title="You stay in control"
            description="Review commands and file changes before approving them. Choose between Ask for permissions and Full access."
          >
            <div role="img" aria-label="Approval card asking to run npm run build, with the permission modes Ask for permissions and Full access below.">
              <ApprovalCard command="npm run build" note="Builds the production bundle in the dist folder. No network access needed." />
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <ModeRow active icon={<ShieldCheck className="h-4 w-4" />} name="Ask for permissions" note="Approve each command" />
                <ModeRow icon={<Zap className="h-4 w-4" />} name="Full access" note="No individual prompts" />
              </div>
            </div>
          </FeatureCard>
        </Reveal>
        <Reveal delay={0.08}>
          <FeatureCard
            index="06"
            icon={<ListChecks className="h-[18px] w-[18px]" />}
            title="Smart project workflow"
            description="Automatic task lists, checkpoints, file diffs, questions, and project-aware conversations."
          >
            <div
              role="img"
              aria-label="Task list with two of four items done, and chips for the latest checkpoint, files changed and lines added or removed."
              className="flex flex-1 flex-col border border-border bg-surface p-3"
            >
              <div className="flex items-center justify-between px-2 pb-2">
                <span className="text-[11px] font-medium text-secondary">Todos</span>
                <span className="font-mono text-[10.5px] text-muted">2 of 4</span>
              </div>
              <TodoList items={workflowTodos} />
              <div className="mt-auto flex flex-wrap gap-2 px-2 pt-3">
                <Chip>
                  <History className="-mt-px mr-1 inline h-3 w-3" />
                  Checkpoint · 2m ago
                </Chip>
                <Chip>3 files changed</Chip>
                <Chip>+18 −6</Chip>
              </div>
            </div>
          </FeatureCard>
        </Reveal>
      </div>
    </Section>
  );
}
