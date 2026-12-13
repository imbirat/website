import type { ReactNode } from "react";
import { FileDiff, ShieldCheck, Terminal } from "lucide-react";
import { cn } from "@/lib/utils";
import { demoProject } from "@/content/product-mock";

type TerminalCardProps = {
  command: string;
  /** Relative path of the command, e.g. "npm run dev". */
  title?: string;
  lines?: ReadonlyArray<{ text: string; tone?: "dim" | "default" | "bright" }>;
  status?: "running" | "exited";
  elapsed?: string;
  className?: string;
  /** Hides the PowerShell prompt line, for output-only previews. */
  bare?: boolean;
  /** Square edges and only a top rule, for previews that sit flush in a card. */
  flush?: boolean;
};

/**
 * Terminal execution card: the command Flux Code ran plus its live output.
 * Output stays monochrome, like the rest of the product.
 */
export function TerminalCard({
  command,
  title = `Ran ${command}`,
  lines = [],
  status = "running",
  elapsed = "00:18",
  className,
  bare = false,
  flush = false,
}: TerminalCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden bg-[#080808]",
        flush ? "border-t border-[#1c1c1c]" : "rounded-lg border border-[#262626]",
        className,
      )}
    >
      <div className="flex h-8 items-center gap-2 border-b border-[#1c1c1c] px-2.5">
        <Terminal className="h-3.5 w-3.5 shrink-0 text-secondary" />
        <span className="min-w-0 truncate text-xs font-medium text-secondary">{title}</span>
        <span className="ml-auto flex shrink-0 items-center gap-1.5 font-mono text-[10.5px] text-muted">
          {status === "running" ? (
            <>
              <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-current" />
              <span className="tabular-nums">Running · {elapsed}</span>
            </>
          ) : (
            <span className="tabular-nums">Exit 0</span>
          )}
        </span>
      </div>
      <div className={cn("space-y-0.5 overflow-hidden px-3 py-2 font-mono text-[11px] leading-[1.75]", flush && "flex-1")}>
        {!bare ? (
          <p>
            <span className="whitespace-nowrap text-muted">PS {demoProject.path}&gt;</span>{" "}
            <span className="whitespace-nowrap text-foreground">{command}</span>
          </p>
        ) : null}
        {lines.map((line, index) => (
          <p
            key={index}
            className={cn(
              "truncate whitespace-pre",
              line.tone === "dim" && "text-muted",
              line.tone === "bright" && "text-foreground",
              (!line.tone || line.tone === "default") && "text-[#a1a1aa]",
            )}
          >
            {line.text}
          </p>
        ))}
        {status === "running" ? (
          <p>
            <span className="text-muted">PS …&gt;</span> <span className="caret text-foreground" />
          </p>
        ) : null}
      </div>
    </div>
  );
}

type DiffLine = { kind: "add" | "del" | "ctx"; text: string; number: number };

type DiffCardProps = {
  file: string;
  additions: number;
  deletions: number;
  lines: ReadonlyArray<DiffLine>;
  className?: string;
};

/** File modification with additions and removals. */
export function DiffCard({ file, additions, deletions, lines, className }: DiffCardProps) {
  return (
    <div className={cn("overflow-hidden rounded-lg border border-[#262626] bg-[#080808]", className)}>
      <div className="flex h-8 items-center gap-2 border-b border-[#1c1c1c] px-2.5">
        <FileDiff className="h-3.5 w-3.5 shrink-0 text-secondary" />
        <span className="min-w-0 truncate font-mono text-[11px] text-secondary">{file}</span>
        <span className="ml-auto shrink-0 font-mono text-[10.5px]">
          <span className="text-[#4ade80]">+{additions}</span> <span className="ml-1 text-[#f87171]">−{deletions}</span>
        </span>
      </div>
      <div className="overflow-hidden py-1.5 font-mono text-[11px] leading-[1.7]">
        {lines.map((line) => (
          <div
            key={line.number}
            className={cn("flex", line.kind === "add" && "bg-white/[0.07]", line.kind === "del" && "bg-white/[0.03]")}
          >
            <span className="w-7 shrink-0 select-none pr-1.5 text-right tabular-nums text-[#3f3f46]">{line.number}</span>
            <span
              className={cn(
                "w-4 shrink-0 select-none text-center",
                line.kind === "add" && "text-[#4ade80]",
                line.kind === "del" && "text-[#f87171]",
                line.kind === "ctx" && "text-[#3f3f46]",
              )}
            >
              {line.kind === "add" ? "+" : line.kind === "del" ? "−" : " "}
            </span>
            <span className={cn("whitespace-pre", line.kind === "del" && "text-muted line-through", line.kind !== "del" && "text-[#d4d4d8]")}>
              {line.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

type ApprovalCardProps = {
  title?: string;
  command?: string;
  note?: string;
  children?: ReactNode;
  className?: string;
};

/** Approval prompt with the three choices: Allow once, Allow for this chat, Deny. */
export function ApprovalCard({
  title = "Run this command?",
  command = "npm install axios",
  note = "Installs axios and updates package.json and the lockfile.",
  children,
  className,
}: ApprovalCardProps) {
  return (
    <div className={cn("rounded-lg border border-[#262626] bg-[#101010] p-3", className)}>
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#262626] bg-[#080808]">
          <ShieldCheck className="h-3.5 w-3.5" />
        </span>
        <span className="text-xs font-medium text-foreground">{title}</span>
        <span className="ml-auto shrink-0 text-[10.5px] text-muted">Waiting for you</span>
      </div>
      {children ?? (
        <>
          <p className="mt-2.5 overflow-hidden rounded-md border border-[#1c1c1c] bg-[#080808] px-2.5 py-2 font-mono text-[11px] text-foreground">
            <span className="truncate block">{command}</span>
          </p>
          <p className="mt-2 text-[11px] leading-relaxed text-muted">{note}</p>
        </>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="rounded-md bg-foreground px-2.5 py-1 text-[11px] font-medium text-background">Allow once</span>
        <span className="rounded-md border border-[#262626] px-2.5 py-1 text-[11px] font-medium text-secondary">Allow for this chat</span>
        <span className="rounded-md px-2 py-1 text-[11px] font-medium text-muted">Deny</span>
      </div>
    </div>
  );
}
