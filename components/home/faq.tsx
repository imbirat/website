"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { faqItems } from "@/content/faq";
import { cn } from "@/lib/utils";

/**
 * Accordion: one open answer at a time, each answer a labelled region that is
 * removed from focus and the accessibility tree while closed. Without scripts
 * every answer stays readable (see the <noscript> rule).
 */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <Section id="faq">
      <SectionHeading title="Frequently asked questions." align="center" />
      <Reveal className="mx-auto w-full max-w-[52rem]">
        <noscript>
          <style>{`[data-faq-answer]{grid-template-rows:1fr !important}`}</style>
        </noscript>
        <div className="divide-y divide-border border-y border-border">
          {faqItems.map((item, i) => {
            const isOpen = open === i;
            const buttonId = `${base}-question-${i}`;
            const answerId = `${base}-answer-${i}`;
            return (
              <div key={item.question}>
                <h3 className="m-0">
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-base font-medium text-foreground transition-colors duration-200 sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn("h-4 w-4 shrink-0 text-secondary transition-transform duration-300 ease-out group-hover:text-foreground", isOpen && "rotate-180")}
                    />
                  </button>
                </h3>
                <div
                  id={answerId}
                  data-faq-answer
                  role="region"
                  aria-labelledby={buttonId}
                  inert={!isOpen}
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="pb-5 pr-6 text-sm leading-relaxed text-secondary sm:pr-12 sm:text-base">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </Section>
  );
}
