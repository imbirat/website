"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AtSign, ChevronRight, Command, FileText, GitCompare, History, Layers, ListTodo, Terminal } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { cn } from "@/lib/utils";
import { TerminalCard } from "@/components/product/execution";

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="h-full overflow-hidden rounded-xl border border-border bg-surface">
      <p className="border-b border-[#1c1c1c] px-3 py-2 font-mono text-[11px] text-secondary">{title}</p>
      <div className="p-3 sm:p-4">{children}</div>
    </div>
  );
}

/** Turn a feature into a static picture, described for screen readers. */
function Picture({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="img" aria-label={label} className="h-full">
      {children}
    </div>
  );
}

const ghostButton = "rounded-md border border-[#262626] px-2.5 py-1 text-[11px] font-medium text-secondary";
const solidButton = "rounded-md bg-foreground px-2.5 py-1 text-[11px] font-medium text-background";

const items = [
  {
    name: "Plan Mode",
    icon: ListTodo,
    description: "Create a plan before modifying project files.",
    label: "Plan mode with three planned steps and buttons to build the plan or keep planning.",
    preview: (
      <Frame title="Plan mode">
        <ol className="space-y-2">
          {["Add a sticky header with a blurred background", "Create a menu grid component", "Connect the cart badge"].map((step, i) => (
            <li key={step} className="flex items-start gap-2.5 rounded-lg border border-[#262626] bg-[#080808] px-3 py-2 text-xs text-secondary">
              <span className="font-mono text-[10.5px] text-muted">{i + 1}</span>
              <span className="leading-snug">{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-muted">No project file changes until you approve the plan.</p>
        <div className="mt-3 flex gap-2">
          <span className={solidButton}>Build this plan</span>
          <span className={ghostButton}>Keep planning</span>
        </div>
      </Frame>
    ),
  },
  {
    name: "Checkpoints",
    icon: History,
    description: "Restore previous file states after agent changes.",
    label: "List of three checkpoints with times and a Restore action next to each.",
    preview: (
      <Frame title="Checkpoints">
        <ul className="divide-y divide-[#1c1c1c]">
          {[
            ["Before npm run build", "2m ago"],
            ["After creating index.tsx", "14m ago"],
            ["Session start", "1h ago"],
          ].map(([name, time], i) => (
            <li key={name} className="flex h-11 items-center gap-3 text-xs">
              <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", i === 0 ? "bg-current text-foreground" : "bg-current text-[#3f3f46]")} />
              <span className="min-w-0 flex-1 truncate text-secondary">{name}</span>
              <span className="font-mono text-[10.5px] text-muted">{time}</span>
              <span className={ghostButton}>Restore</span>
            </li>
          ))}
        </ul>
      </Frame>
    ),
  },
  {
    name: "Changes",
    icon: GitCompare,
    description: "Review file modifications and inspect diffs.",
    label: "Changed files list with lines added and removed per file, Header.tsx selected.",
    preview: (
      <Frame title="Changes · 3 files · +66 −5">
        <ul className="space-y-2">
          {[
            ["src/components/Header.tsx", 6, 3, true],
            ["src/pages/index.tsx", 48, 0, false],
            ["README.md", 12, 2, false],
          ].map(([file, add, del, active]) => (
            <li
              key={file as string}
              className={cn("flex h-10 items-center gap-2.5 rounded-lg px-3 font-mono text-[11px]", active ? "bg-[#151515]" : "")}
            >
              <span className="min-w-0 flex-1 truncate text-[#d4d4d8]">{file}</span>
              <span className="shrink-0 text-[#4ade80]">+{add}</span>
              <span className="shrink-0 text-[#f87171]">−{del}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 border-t border-[#1c1c1c] pt-3 text-xs text-muted">Open a file to inspect the diff line by line.</p>
      </Frame>
    ),
  },
  {
    name: "Terminal",
    icon: Terminal,
    description: "See commands and live terminal output.",
    label: "Terminal card running npm run dev, with the local address printed in the output.",
    preview: (
      <Frame title="Terminal">
        <TerminalCard
          command="npm run dev"
          lines={[
            { text: "> coffee-shop@0.4.2 dev", tone: "dim" },
            { text: "VITE  ready in 412 ms", tone: "default" },
            { text: "Local:   http://localhost:5173/", tone: "bright" },
          ]}
        />
      </Frame>
    ),
  },
  {
    name: "Project Memory",
    icon: FileText,
    description: "Use FLUX.md to provide project-specific instructions.",
    label: "FLUX.md file open in the editor with project-specific instructions.",
    preview: (
      <Frame title="FLUX.md">
        <div className="space-y-1 font-mono text-[11px] leading-[1.8]">
          <p>
            <span className="code-kw"># Coffee shop</span>
          </p>
          <p className="code-cm">Instructions for the agent working in this project.</p>
          <p className="text-[#d4d4d8]">
            Stack: <span className="code-type">TypeScript</span>, Tailwind CSS
          </p>
          <p className="text-[#d4d4d8]">Run npm run build before finishing a task.</p>
          <p className="text-[#d4d4d8]">Use kebab-case file names.</p>
        </div>
      </Frame>
    ),
  },
  {
    name: "Smart Context",
    icon: Layers,
    description: "Monitor context usage and compact older conversation history when necessary.",
    label: "Context meter at 72 percent used, with a button to compact older messages.",
    preview: (
      <Frame title="Context">
        <div className="flex items-baseline justify-between text-xs">
          <span className="text-foreground">72% of the context window used</span>
          <span className="font-mono text-[10.5px] text-muted">38k / 53k</span>
        </div>
        <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-[#262626]">
          <span className="h-full w-[38%] bg-foreground" />
          <span className="h-full w-[34%] bg-secondary" />
          <span className="h-full w-[28%] bg-[#262626]" />
        </div>
        <div className="mt-2 flex justify-between font-mono text-[10.5px] text-muted">
          <span>Current task</span>
          <span>Older history</span>
          <span>Free</span>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-secondary">
          Compacting summarizes older messages so the conversation stays within the context window.
        </p>
        <div className="mt-3 flex gap-2">
          <span className={ghostButton}>Compact now</span>
          <span className="rounded-md px-2 py-1 text-[11px] text-muted">Automatic when necessary</span>
        </div>
      </Frame>
    ),
  },
  {
    name: "File Mentions",
    icon: AtSign,
    description: "Use @ to reference project files.",
    label: "Prompt with an @ mention of Header.tsx and a list of matching project files.",
    preview: (
      <Frame title="Composer">
        <div className="rounded-lg border border-[#262626] bg-[#101010] px-3 py-2.5 text-xs text-foreground">
          Make
          <span className="mx-1 rounded border border-[#3f3f46] bg-[#151515] px-1.5 py-0.5 font-mono text-[11px] text-secondary">
            @src/components/Header.tsx
          </span>
          sticky on mobile
        </div>
        <ul className="mt-2 space-y-0.5">
          {[
            ["src/components/Header.tsx", true],
            ["src/components/Header.test.tsx", false],
            ["src/components/layout/HeaderNav.tsx", false],
          ].map(([file, active]) => (
            <li
              key={file as string}
              className={cn("flex h-8 items-center rounded-md px-2.5 font-mono text-[11px]", active ? "bg-[#151515] text-foreground" : "text-secondary")}
            >
              {file}
            </li>
          ))}
        </ul>
      </Frame>
    ),
  },
  {
    name: "Slash Commands",
    icon: Command,
    description: "Use commands like /plan, /init, /compact, and /settings.",
    label: "Composer with a slash command menu listing plan, init, compact and settings.",
    preview: (
      <Frame title="Composer">
        <div className="rounded-lg border border-[#262626] bg-[#101010] px-3 py-2.5 font-mono text-xs text-foreground">
          /plan<span className="caret" />
        </div>
        <ul className="mt-2 space-y-0.5">
          {[
            ["/plan", "Switch to plan mode", true],
            ["/init", "Create FLUX.md", false],
            ["/compact", "Compact the conversation", false],
            ["/settings", "Open settings", false],
          ].map(([name, note, active]) => (
            <li
              key={name as string}
              className={cn("flex h-8 items-center gap-3 rounded-md px-2.5 text-[11px]", active ? "bg-[#151515]" : "")}
            >
              <span className="w-20 shrink-0 font-mono text-foreground">{name}</span>
              <span className="truncate text-muted">{note}</span>
            </li>
          ))}
        </ul>
      </Frame>
    ),
  },
] as const;

export function Showcase() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const list = useRef<HTMLDivElement>(null);
  const base = useId();
  const current = items[index] ?? items[0];

  const select = (next: number, focus = false) => {
    setIndex(next);
    const tab = tabs.current[next];
    if (!tab) return;
    if (focus) tab.focus();
    // Keep the active chip visible when the list scrolls sideways on small screens.
    list.current?.scrollTo({ left: Math.max(0, tab.offsetLeft - 16) });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next: number | null = null;
    const last = items.length - 1;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    select(next, true);
  };

  return (
    <Section id="showcase">
      <SectionHeading title="More than a chat window." description="Small tools that keep long sessions under control." />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
        <Reveal className="min-w-0 lg:col-span-5">
          <div
            ref={list}
            role="tablist"
            aria-label="More features"
            onKeyDown={onKeyDown}
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:flex-col lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {items.map((item, i) => {
              const Icon = item.icon;
              const selected = i === index;
              return (
                <button
                  key={item.name}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${base}-tab-${i}`}
                  aria-selected={selected}
                  aria-controls={`${base}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  className={cn(
                    "group flex h-auto min-h-11 min-w-max shrink-0 items-center gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors duration-200 lg:w-full",
                    selected ? "border-[#3f3f46] bg-card" : "border-border bg-transparent hover:border-[#3f3f46] hover:bg-card/60",
                  )}
                >
                  <Icon
                    aria-hidden="true"
                    className={cn("h-4 w-4 shrink-0 transition-colors duration-200", selected ? "text-foreground" : "text-secondary group-hover:text-foreground")}
                  />
                  <span className="min-w-0 truncate text-sm font-medium transition-colors duration-200">{item.name}</span>
                  <ChevronRight
                    aria-hidden="true"
                    className={cn("h-3.5 w-3.5 shrink-0 transition-all duration-200", selected ? "text-foreground opacity-100" : "opacity-0")}
                  />
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
          <div className="flex min-h-[400px] flex-col rounded-2xl border border-border bg-card p-4 sm:p-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={index}
                role="tabpanel"
                id={`${base}-panel`}
                aria-labelledby={`${base}-tab-${index}`}
                tabIndex={0}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="flex min-h-0 flex-1 flex-col rounded-lg"
              >
                <p className="mb-4 shrink-0 text-sm leading-relaxed text-secondary">{current.description}</p>
                <div className="min-h-0 flex-1">
                  <Picture label={current.label}>{current.preview}</Picture>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
