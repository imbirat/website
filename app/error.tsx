"use client";

import { useEffect } from "react";
import { Container } from "@/components/ui/section";
import { ButtonLink, buttonStyles } from "@/components/ui/button";

/** Shown when a page throws while rendering; the layout around it stays. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-secondary">Something went wrong</p>
      <h1 className="mt-4 text-balance text-[clamp(2.25rem,5.5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
        This page could not be shown.
      </h1>
      <p className="mt-5 max-w-[34rem] text-pretty text-base leading-relaxed text-secondary sm:text-lg">
        Nothing on your computer is affected. Loading the page again usually fixes it.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className={buttonStyles()}>
          Try again
        </button>
        <ButtonLink href="/" variant="secondary">
          Back to the homepage
        </ButtonLink>
      </div>
    </Container>
  );
}
