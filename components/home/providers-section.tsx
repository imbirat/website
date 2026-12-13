import { KeyRound, ListChecks, RefreshCw, Search, SlidersHorizontal } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { LogoMark } from "@/components/brand/logo";
import { ModelPicker, ProviderSettings } from "@/components/product/providers";

const points = [
  { icon: KeyRound, text: "Add your own API keys" },
  { icon: Search, text: "Discover available models" },
  { icon: ListChecks, text: "Select which models appear in the composer" },
  { icon: RefreshCw, text: "Switch models whenever needed" },
  { icon: SlidersHorizontal, text: "Configure reasoning effort when supported" },
] as const;

export function ProvidersSection() {
  return (
    <Section id="providers">
      <SectionHeading
        title="Your models. Your choice."
        description="Flux Code works with the AI providers you already use. Connect your API key and choose your preferred models."
      />

      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <ul className="space-y-1">
            {points.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-4 py-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-secondary">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-base text-foreground">{text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 border-l border-border pl-5 text-sm leading-relaxed text-secondary">
            Anthropic, OpenAI, Google Gemini, Groq, OpenRouter, Nvidia, or a custom provider. Provider names are trademarks of
            their respective owners.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div
            role="img"
            aria-label="Provider settings screen listing connected providers, with a Select model dialog in front of it."
            className="relative pb-16 sm:pb-[248px]"
          >
            <div className="overflow-hidden rounded-2xl border border-border bg-[#080808] shadow-[0_40px_100px_-40px_rgba(255,255,255,0.16)]">
              <div className="flex h-10 items-center gap-2 border-b border-[#1c1c1c] pl-3 text-xs font-medium text-secondary">
                <LogoMark className="h-3.5 w-3.5" />
                Settings
              </div>
              <ProviderSettings className="min-h-[300px] sm:min-h-[488px]" />
            </div>
            <div className="relative z-10 -mt-14 ml-auto w-[min(100%,320px)] sm:absolute sm:-bottom-52 sm:right-6 sm:mt-0">
              <ModelPicker />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
