import type { ReactNode, Ref } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/brand/logo";
import { ModelSelector, PermissionSelector } from "@/components/product/shell";

type ChatPanelProps = {
  /** Conversation title shown in the panel header. */
  title: string;
  children: ReactNode;
  /** Composer or anything else pinned to the bottom. */
  footer?: ReactNode;
  className?: string;
  bodyClassName?: string;
  /** Lets the message list scroll instead of clipping, for growing conversations. */
  scroll?: boolean;
  bodyRef?: Ref<HTMLDivElement>;
};

/** Conversation column: header with the model and permission selectors, messages, composer. */
export function ChatPanel({ title, children, footer, className, bodyClassName, scroll = false, bodyRef }: ChatPanelProps) {
  return (
    <section className={cn("flex min-w-0 flex-1 flex-col bg-[#0c0c0c]", className)}>
      <header className="flex h-10 shrink-0 items-center gap-2 border-b border-[#1c1c1c] px-3">
        <span className="min-w-0 truncate text-xs font-medium text-secondary">{title}</span>
        <div className="ml-auto flex min-w-0 shrink items-center gap-2">
          <ModelSelector compact className="shrink" />
          <PermissionSelector compact className="shrink" />
        </div>
      </header>
      <div
        ref={bodyRef}
        className={cn(
          "min-h-0 flex-1 space-y-4 px-3 py-3 sm:px-4",
          scroll
            ? "overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            : "overflow-hidden",
          bodyClassName,
        )}
      >
        {children}
      </div>
      {footer}
    </section>
  );
}

/** What the user typed, as a bubble on the right. */
export function UserMessage({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-end">
      <p className="max-w-[88%] rounded-lg bg-[#151515] px-3 py-2 text-xs leading-relaxed text-foreground">{children}</p>
    </div>
  );
}

/** Agent turn, marked with the Flux symbol. */
export function AgentMessage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex gap-2.5", className)}>
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#262626] bg-[#151515]">
        <LogoMark className="h-2.5 w-2.5" />
      </span>
      <div className="min-w-0 flex-1 space-y-2.5 text-xs leading-relaxed text-secondary">{children}</div>
    </div>
  );
}

type ToolRowProps = {
  icon: ReactNode;
  label: string;
  meta?: ReactNode;
  metaTone?: "default" | "positive" | "negative";
};

/** One step of agent work, e.g. "Read Header.tsx · 48 lines". */
export function ToolRow({ icon, label, meta, metaTone = "default" }: ToolRowProps) {
  return (
    <div className="flex min-h-5 min-w-0 items-center gap-2 text-xs">
      <span className="shrink-0 text-muted">{icon}</span>
      <span className="truncate text-secondary">{label}</span>
      {meta ? (
        <span
          className={cn(
            "ml-auto shrink-0 font-mono text-[10.5px] tabular-nums",
            metaTone === "positive" && "text-[#4ade80]",
            metaTone === "negative" && "text-[#f87171]",
            metaTone === "default" && "text-muted",
          )}
        >
          {meta}
        </span>
      ) : null}
    </div>
  );
}

/** "+6 −3" change count used next to edited files. */
export function ChangeCount({ additions, deletions }: { additions: number; deletions: number }) {
  return (
    <>
      <span className="text-[#4ade80]">+{additions}</span> <span className="text-[#f87171]">−{deletions}</span>
    </>
  );
}

type WorkGroupProps = {
  summary?: string;
  detail?: string;
  children: ReactNode;
};

/** Collapsed group of tool steps, like the "worked for 1m" rows in agent UIs. */
export function WorkGroup({ summary = "Did some work", detail = "4 steps · 58s", children }: WorkGroupProps) {
  return (
    <div className="rounded-lg border border-[#262626]">
      <div className="flex h-8 items-center gap-1.5 px-2.5 text-xs text-muted">
        <ChevronRight className="h-3 w-3" />
        <span className="text-secondary">{summary}</span>
        <span className="ml-auto font-mono text-[10.5px]">{detail}</span>
      </div>
      <div className="space-y-1.5 border-t border-[#1c1c1c] bg-[#080808] px-2.5 py-2">{children}</div>
    </div>
  );
}

/** Inline code chip inside mock copy. */
export function Code({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("rounded border border-[#262626] bg-[#080808] px-1 font-mono text-[10.5px] text-foreground", className)}>
      {children}
    </span>
  );
}
