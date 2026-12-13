import type { ReactNode } from "react";
import { Check, ChevronDown, Plus, Settings, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { modelCatalog } from "@/content/product-mock";

/** The providers Flux Code can connect to, as text labels in the previews. */
export const providers: ReadonlyArray<{ name: string; connected: boolean; models: readonly string[] }> = [
  ...modelCatalog.map(({ provider, connected, models }) => ({ name: provider, connected, models })),
  { name: "Custom", connected: false, models: [] },
];

/** Small square with the provider's initial, standing in for its logo in mockups. */
export function ProviderAvatar({ name, connected, className }: { name: string; connected: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#262626] text-[10px] font-semibold",
        connected ? "bg-foreground text-background" : "bg-[#151515] text-secondary",
        className,
      )}
    >
      {name.charAt(0)}
    </span>
  );
}

/** One provider in a list: name, and either the number of models or a prompt to add a key. */
export function ProviderRow({ name, connected, count, className }: { name: string; connected: boolean; count: number; className?: string }) {
  return (
    <div className={cn("flex h-9 items-center gap-2.5 rounded-md px-2.5", className)}>
      <ProviderAvatar name={name} connected={connected} />
      <span className="text-xs font-medium text-foreground">{name}</span>
      <span className={cn("ml-auto shrink-0 font-mono text-[10.5px]", connected ? "text-muted" : "text-secondary")}>
        {connected ? `${count} models` : "Add API key"}
      </span>
    </div>
  );
}

type SettingsLineProps = { active?: boolean; children: ReactNode };

function SettingsLine({ active, children }: SettingsLineProps) {
  return (
    <span className={cn("flex h-8 items-center rounded-md px-2.5 text-xs", active ? "bg-[#151515] text-foreground" : "text-secondary")}>
      {children}
    </span>
  );
}

const fieldClass = "flex h-8 min-w-0 items-center rounded-md border border-[#262626] bg-[#080808] px-2.5 font-mono text-[11px]";

/**
 * Settings screen, Providers page: each connected provider with a masked key,
 * the others with a prompt to add one.
 */
export function ProviderSettings({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-1 bg-[#080808]", className)}>
      <nav aria-hidden="true" className="hidden w-[148px] shrink-0 flex-col gap-0.5 border-r border-[#1c1c1c] p-2.5 sm:flex">
        <span className="flex h-7 items-center gap-1.5 px-2.5 text-xs font-medium text-foreground">
          <Settings className="h-3.5 w-3.5" />
          Settings
        </span>
        <div className="mt-3" />
        <SettingsLine>General</SettingsLine>
        <SettingsLine active>Providers</SettingsLine>
        <SettingsLine>Models</SettingsLine>
        <SettingsLine>Permissions</SettingsLine>
        <SettingsLine>Updates</SettingsLine>
      </nav>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-10 shrink-0 items-center gap-2 border-b border-[#1c1c1c] px-4">
          <span className="text-xs font-medium text-foreground">Providers</span>
          <span className="ml-auto flex items-center gap-1 rounded-md border border-[#262626] px-2 py-1 text-[11px] text-secondary">
            <Plus className="h-3 w-3" />
            Add provider
          </span>
        </div>
        <ul className="flex-1 divide-y divide-[#1c1c1c] px-4 pb-14 sm:pb-[132px]">
          {providers.map((provider) => (
            <li key={provider.name} className="flex h-10 items-center gap-2.5">
              <ProviderAvatar name={provider.name} connected={provider.connected} />
              <span className="text-xs font-medium text-foreground">{provider.name}</span>
              {provider.connected ? (
                <>
                  <span className={cn(fieldClass, "ml-auto w-[112px] justify-between text-muted")}>
                    <span className="tracking-[0.12em]">••••••••</span>
                    <span className="text-secondary">{provider.models[0].slice(-4)}</span>
                  </span>
                  <span className="rounded-md px-2 py-1 text-[11px] text-secondary">Manage</span>
                </>
              ) : (
                <span className="ml-auto rounded-md border border-[#262626] px-2.5 py-1 text-[11px] text-secondary">Add API key</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Dialog for choosing the models that appear in the composer. */
export function ModelPicker({ className }: { className?: string }) {
  const rows = modelCatalog.filter((provider) => provider.connected);
  return (
    <div className={cn("flex w-full max-w-[340px] flex-col overflow-hidden rounded-xl border border-[#262626] bg-[#101010] shadow-2xl", className)}>
      <div className="flex h-10 shrink-0 items-center border-b border-[#1c1c1c] pl-3.5 pr-2">
        <span className="text-xs font-medium text-foreground">Select model</span>
        <span className="ml-auto flex h-7 w-7 items-center justify-center rounded-md text-muted">
          <X className="h-3.5 w-3.5" />
        </span>
      </div>
      <ul className="p-1.5">
        {rows.map((provider) => (
          <li key={provider.provider}>
            <p className="px-2 pb-1 pt-2 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">{provider.provider}</p>
            {provider.models.slice(0, 2).map((model, index) => (
              <span
                key={model}
                className={cn("flex h-8 items-center gap-2 rounded-md px-2 font-mono text-[11px]", index === 0 ? "bg-[#151515] text-foreground" : "text-secondary")}
              >
                {model}
                {index === 0 ? <Check className="ml-auto h-3.5 w-3.5" /> : null}
              </span>
            ))}
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between gap-2 border-t border-[#1c1c1c] px-3 py-2.5">
        <span className="text-[11px] text-secondary">Reasoning effort</span>
        <span className={cn(fieldClass, "h-7 gap-3 text-foreground")}>
          High
          <ChevronDown className="h-3 w-3 shrink-0 text-muted" />
        </span>
      </div>
    </div>
  );
}
