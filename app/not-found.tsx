import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { LogoMark } from "@/components/brand/logo";

/** Branded 404. Served with status 404 for any path that has no route. */
export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <LogoMark className="h-8 w-8" />
      <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-secondary">404</p>
      <h1 className="animate-rise mt-4 text-balance text-[clamp(2.25rem,5.5vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.04em]">
        This page does not exist.
      </h1>
      <p className="mt-5 max-w-[34rem] text-pretty text-base leading-relaxed text-secondary sm:text-lg">
        The address may have changed, or it was typed wrong. Nothing else is wrong: the site is here.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">Back to the homepage</ButtonLink>
        <ButtonLink href="/docs" variant="secondary">
          Documentation
        </ButtonLink>
      </div>
    </Container>
  );
}
