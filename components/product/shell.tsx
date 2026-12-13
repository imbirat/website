import type { ReactNode } from "react";
import {
  ArrowUp,
  AtSign,
  ChevronDown,
  Command,
  FolderClosed,
  Minus,
  Settings,
  ShieldCheck,
  Square,
  SquarePen,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { defaultModel, demoProject, permissionModes, recentThreads } from "@/content/product-mock";
import { LogoMark } from "@/components/brand/logo";

/** Colours used only inside product mockups. */
export const app = {
  bg: "bg-[#0c0c0c]",
  well: "bg-[#080808]",
  raised: "bg-[#151515]",
  card: "bg-[#101010]",
  edge: "border-[#1c1c1c]",
  line: "border-[#262626]",
};

type AppWindowProps = {
  children: ReactNode;
  /** Describes the picture for screen readers. */
  label: string;
  folder?: string;
  className?: string;
  /** False for interactive recreations whose content must stay readable to AT. */
  decorative?: boolean;
};

/**
 * Frame of the Flux Code desktop window: caption bar with the app name, the
 * working folder selector in the middle and Windows caption buttons on the
 * right. Static recreations are announced as a single image.
 */
export function AppWindow({ children, label, folder = demoProject.name, className, decorative = true }: AppWindowProps) {
  return (
    <div
      {...(decorative ? { role: "img" } : {})}
      aria-label={label}
      className={cn("relative isolate flex flex-col overflow-hidden rounded-xl border border-border bg-[#0c0c0c] text-left", className)}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      <div className="relative flex h-10 shrink-0 items-center gap-2 border-b border-[#1c1c1c] pl-3">
        <LogoMark className="h-3.5 w-3.5" />
        <span className="text-xs font-medium text-secondary">Flux Code</span>

        {/* Working folder selector, centred like a window title. */}
        <span className="absolute left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-md border border-[#262626] bg-[#151515] py-1 pl-2 pr-1.5 text-[11px] text-secondary">
          <FolderClosed className="h-3 w-3" />
          {folder}
          <ChevronDown className="h-3 w-3 text-muted" />
        </span>

        <span className="ml-auto flex self-stretch text-muted">
          <span className="flex w-10 items-center justify-center">
            <Minus className="h-3 w-3" />
          </span>
          <span className="flex w-10 items-center justify-center">
            <Square className="h-2.5 w-2.5" />
          </span>
          <span className="flex w-10 items-center justify-center">
            <X className="h-3.5 w-3.5" />
          </span>
        </span>
      </div>
      {children}
    </div>
  );
}

type AppSidebarProps = {
  active?: string;
  model?: string;
  className?: string;
};

/** Project folder picker, new chat, recent conversations and account status. */
export function AppSidebar({ active = "Fix mobile navigation", model = defaultModel, className }: AppSidebarProps) {
  return (
    <aside className={cn("flex w-[212px] shrink-0 flex-col border-r border-[#1c1c1c] bg-[#080808]", className)}>
      <div className="px-2 pt-3">
        <span className="flex items-center gap-2 rounded-md border border-[#262626] bg-[#151515] py-1.5 pl-2.5 pr-2">
          <FolderClosed className="h-3.5 w-3.5 shrink-0 text-secondary" />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-xs font-medium text-foreground">{demoProject.name}</span>
            <span className="block truncate text-[10px] text-muted">{demoProject.path}</span>
          </span>
          <ChevronDown className="h-3 w-3 shrink-0 text-muted" />
        </span>
        <span className="mt-2 flex h-8 items-center gap-2 rounded-md border border-[#262626] px-2.5 text-xs font-medium text-secondary">
          <SquarePen className="h-3.5 w-3.5" />
          New chat
        </span>
      </div>

      <p className="mt-5 px-4 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">Recent</p>
      <div className="mt-2 min-h-0 flex-1 space-y-3 overflow-hidden px-2 pb-3">
        {recentThreads.map((group) => (
          <div key={group.label}>
            <p className="px-2 pb-1 text-[10px] text-muted">{group.label}</p>
            <ul className="space-y-0.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className={cn(
                    "flex h-7 items-center truncate rounded-md px-2 text-xs",
                    item === active ? "bg-[#151515] text-foreground" : "text-secondary",
                  )}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-[#1c1c1c] py-2.5 pl-3 pr-2">
        <span className="flex items-center gap-1.5 text-[11px] text-secondary">
          <Settings className="h-3.5 w-3.5" />
          Settings
        </span>
        <span className="flex items-center gap-1.5 rounded-md px-1.5 py-1 text-[11px] text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          <span className="max-w-[96px] truncate font-mono">{model}</span>
        </span>
      </div>
    </aside>
  );
}

const pillClass =
  "inline-flex h-7 min-w-0 max-w-full items-center gap-1.5 rounded-md border border-[#262626] bg-[#151515] px-2 text-[11px] font-medium text-secondary";

/** Model picker pill, shown in the chat header and the composer. */
export function ModelSelector({ model = defaultModel, className, compact = false }: { model?: string; className?: string; compact?: boolean }) {
  return (
    <span className={cn(pillClass, className)}>
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-70" />
      <span className={cn("min-w-0 truncate font-mono", compact && "hidden lg:inline")}>{model}</span>
      <ChevronDown className="h-3 w-3 shrink-0 text-muted" />
    </span>
  );
}

/** Permission mode picker: "Ask for permissions" or "Full access". */
export function PermissionSelector({
  mode = permissionModes[0],
  className,
  compact = false,
}: {
  mode?: (typeof permissionModes)[number];
  className?: string;
  compact?: boolean;
}) {
  return (
    <span className={cn(pillClass, className)}>
      <ShieldCheck className="h-3 w-3 shrink-0" />
      <span className={cn("min-w-0 truncate", compact && "hidden lg:inline")}>{mode}</span>
      <ChevronDown className="h-3 w-3 shrink-0 text-muted" />
    </span>
  );
}

type ComposerProps = {
  placeholder?: string;
  contextPercent?: number;
  model?: string;
  mode?: (typeof permissionModes)[number];
  /** True while text is being typed, as in the animated demo. */
  typing?: boolean;
  className?: string;
};

/** Prompt box with mention and command shortcuts, context meter and mode pickers. */
export function Composer({ placeholder = "Describe a task…", contextPercent = 38, model = defaultModel, mode = permissionModes[0], typing = false, className }: ComposerProps) {
  return (
    <div className={cn("shrink-0 border-t border-[#1c1c1c] bg-[#0c0c0c] p-3", className)}>
      <div className="rounded-lg border border-[#262626] bg-[#101010]">
        <p className={cn("min-h-[44px] px-3 pt-2.5 text-xs leading-relaxed", typing ? "text-foreground" : "text-muted")}>
          {placeholder}
          {typing ? <span className="caret text-foreground" /> : null}
        </p>
        <div className="flex items-center gap-1 px-2 pb-2">
          <span className="flex h-6 items-center gap-1 rounded px-1.5 text-[11px] text-muted">
            <AtSign className="h-3 w-3" />
            Mention
          </span>
          <span className="flex h-6 items-center gap-1 rounded px-1.5 text-[11px] text-muted">
            <Command className="h-3 w-3" />
            Commands
          </span>
          <span className="ml-auto flex items-center gap-1.5 font-mono text-[10.5px] text-muted">
            <span className="h-1 w-12 overflow-hidden rounded-full bg-[#262626]">
              <span className="block h-full bg-secondary" style={{ width: `${contextPercent}%` }} />
            </span>
            {contextPercent}%
          </span>
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-foreground text-background">
            <ArrowUp className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
      <div className="mt-2 hidden items-center justify-between gap-2 sm:flex">
        <ModelSelector compact model={model} className="shrink" />
        <PermissionSelector compact mode={mode} className="shrink" />
      </div>
    </div>
  );
}
