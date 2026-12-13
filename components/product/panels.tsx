import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, Circle, FileCode2, FolderClosed, Lock, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";

export type TodoItem = { text: string; state: "done" | "active" | "pending" };

/** The agent's task list with its three states: finished, in progress, pending. */
export function TodoList({ items, className }: { items: ReadonlyArray<TodoItem>; className?: string }) {
  return (
    <ol className={cn("space-y-0.5", className)}>
      {items.map((item) => {
        const done = item.state === "done";
        const active = item.state === "active";
        return (
          <li
            key={item.text}
            className={cn("flex items-start gap-2 rounded-md px-2 py-1.5 text-xs", active && "bg-[#151515]")}
          >
            {done ? (
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            ) : active ? (
              <span className="mt-1 h-3 w-3 shrink-0 animate-spin rounded-full border border-[#3f3f46] border-t-foreground" />
            ) : (
              <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted" />
            )}
            <span className={cn("leading-snug", done && "text-muted line-through", active && "text-foreground", !done && !active && "text-secondary")}>
              {item.text}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

type SidePanelProps = {
  tabs: ReadonlyArray<string>;
  active: string;
  children: ReactNode;
  className?: string;
  /** Width utility; override when the panel sits under the chat on small screens. */
  width?: string;
  /** False when the panel is not on the right of the chat, e.g. below it. */
  bordered?: boolean;
};

/** Right-hand panel with tabs such as Todos, Browser and Changes. */
export function SidePanel({ tabs, active, children, className, width = "w-[264px]", bordered = true }: SidePanelProps) {
  return (
    <aside
      className={cn("flex shrink-0 flex-col bg-[#080808]", bordered && "border-l border-[#1c1c1c]", width, className)}
    >
      <div className="flex h-10 shrink-0 items-center gap-1 border-b border-[#1c1c1c] px-2" role="presentation">
        {tabs.map((tab) => (
          <span
            key={tab}
            className={cn(
              "rounded-md px-2 py-1 text-[11px] font-medium",
              tab === active ? "bg-[#151515] text-foreground" : "text-muted",
            )}
          >
            {tab}
          </span>
        ))}
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
    </aside>
  );
}

type BrowserPanelProps = {
  url?: string;
  children?: ReactNode;
  className?: string;
};

/** Built-in browser: navigation, address bar with the localhost origin and the page itself. */
export function BrowserPanel({ url = "localhost:5173", children, className }: BrowserPanelProps) {
  return (
    <div className={cn("flex h-full flex-col bg-[#080808]", className)}>
      <div className="flex h-9 shrink-0 items-center gap-1.5 border-b border-[#1c1c1c] px-2 text-muted">
        <ArrowLeft className="h-3.5 w-3.5" />
        <ArrowRight className="h-3.5 w-3.5" />
        <span className="flex h-6 min-w-0 flex-1 items-center gap-1.5 rounded-md border border-[#262626] bg-[#151515] px-2 font-mono text-[10.5px] text-secondary">
          <Lock className="h-2.5 w-2.5 shrink-0" />
          <span className="truncate">{url}</span>
        </span>
        <RotateCw className="h-3.5 w-3.5" />
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">{children ?? <MiniSite />}</div>
    </div>
  );
}

/**
 * The site being built in the previews: a coffee shop landing page. It scales
 * with its container, so the same markup reads as a page in both a narrow
 * side panel and a large demo window.
 */
export function MiniSite({ className }: { className?: string }) {
  return (
    <div className={cn("@container bg-[#f4f1ea] text-[#1a1714]", className)}>
      <header className="flex items-center justify-between gap-[4cqw] border-b border-black/10 px-[4cqw] py-[2.6cqw]">
        <span className="font-semibold tracking-tight text-[clamp(0.875rem,3.2cqw,1.25rem)]">Harbor Roasters</span>
        <span className="flex gap-[4cqw] text-[clamp(0.6875rem,2.4cqw,0.95rem)] text-black/60">
          <span>Shop</span>
          <span>Story</span>
          <span>Cart (2)</span>
        </span>
      </header>
      <div className="grid items-center gap-[3cqw] px-[4cqw] py-[4.5cqw] @md:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="text-[clamp(0.625rem,2cqw,0.8rem)] uppercase tracking-[0.16em] text-black/50">Freshly roasted</p>
          <p className="mt-[1.5cqw] font-semibold leading-[1.06] tracking-[-0.03em] text-[clamp(1.25rem,7cqw,2.75rem)]">
            Small-batch coffee, roasted this week.
          </p>
          <p className="mt-[2cqw] max-w-[38ch] text-[clamp(0.75rem,2.5cqw,1rem)] text-black/60">
            Beans from twelve farms, delivered within days of roasting.
          </p>
          <div className="mt-[3cqw] flex flex-wrap gap-[2cqw]">
            <span className="rounded-full bg-[#1a1714] px-[3.6cqw] py-[1.9cqw] text-[clamp(0.6875rem,2.3cqw,0.9rem)] font-medium text-[#f4f1ea]">
              Shop beans
            </span>
            <span className="rounded-full border border-black/20 px-[3.6cqw] py-[1.9cqw] text-[clamp(0.6875rem,2.3cqw,0.9rem)] font-medium">
              Find a café
            </span>
          </div>
        </div>
        <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-[#c9a27a] via-[#a67c55] to-[#6d4a33] shadow-inner" />
      </div>
      <div className="grid grid-cols-3 gap-[2cqw] px-[4cqw] pb-[4cqw]">
        {[
          ["Espresso", "Dark chocolate"],
          ["Filter", "Citrus, honey"],
          ["Decaf", "Toasted nut"],
        ].map(([name, note]) => (
          <div key={name} className="rounded-lg border border-black/10 bg-white/40 p-[2cqw]">
            <div className="aspect-square rounded-md bg-[#e2d8c8]" />
            <p className="mt-[1.6cqw] font-medium text-[clamp(0.6875rem,2.4cqw,0.95rem)]">{name}</p>
            <p className="text-[clamp(0.625rem,2cqw,0.8rem)] text-black/50">{note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

type TreeNode = { name: string; depth: number; kind?: "folder" | "file"; status?: "new" | "edited"; active?: boolean };

type FileTreeProps = {
  nodes: ReadonlyArray<TreeNode>;
  className?: string;
  title?: string;
};

/** Project file tree with new and edited files flagged. */
export function FileTree({ nodes, className, title }: FileTreeProps) {
  return (
    <div className={cn("overflow-hidden rounded-lg border border-[#262626] bg-[#080808]", className)}>
      {title ? <p className="border-b border-[#1c1c1c] px-3 py-2 font-mono text-[11px] text-secondary">{title}</p> : null}
      <ul className="py-1.5 font-mono text-[11px] leading-[1.9]">
        {nodes.map((node) => {
          const folder = node.kind === "folder";
          return (
            <li
              key={`${node.depth}-${node.name}`}
              className={cn("flex h-7 items-center gap-1.5 pr-3", node.active && "bg-[#151515]")}
              style={{ paddingLeft: 12 + node.depth * 14 }}
            >
              {folder ? (
                <FolderClosed className="h-3 w-3 shrink-0 text-secondary" />
              ) : (
                <FileCode2 className="h-3 w-3 shrink-0 text-muted" />
              )}
              <span className={cn("truncate", folder ? "text-secondary" : "text-[#d4d4d8]", node.active && "text-foreground")}>
                {node.name}
              </span>
              {node.status ? (
                <span
                  className={cn("ml-auto shrink-0 font-sans text-[10px]", node.status === "new" ? "text-[#4ade80]" : "text-muted")}
                >
                  {node.status === "new" ? "New" : "+6 −3"}
                </span>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
