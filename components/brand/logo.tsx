import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * The Flux mark: an "F" whose two arms end in forward points. Drawn on a 32
 * grid. app/icon.svg and the generated favicons use this same path.
 */
export const LOGO_PATH = "M4 4h6v24H4zM10 4h14l5 4-5 4H10zM10 15.5h7l5 4-5 4h-7z";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor" className={cn("h-5 w-5 shrink-0", className)}>
      <path d={LOGO_PATH} />
    </svg>
  );
}

/** Mark plus wordmark, linking to the homepage. */
export function LogoLockup({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("inline-flex h-11 items-center gap-2.5", className)} aria-label="Flux Code home">
      <LogoMark />
      <span className="text-[15px] font-semibold tracking-tight">Flux Code</span>
    </Link>
  );
}
