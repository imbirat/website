import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary";
export type ButtonSize = "sm" | "md" | "lg";

type Style = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

const base =
  "group inline-flex shrink-0 items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none";

const variants: Record<ButtonVariant, string> = {
  // Disabled keeps a readable label: it must still say "Coming Soon" clearly.
  primary:
    "bg-foreground text-background hover:bg-[#e4e4e7] active:bg-[#d4d4d8] disabled:bg-foreground/15 disabled:text-foreground",
  secondary:
    "border border-foreground/15 bg-transparent text-foreground hover:border-foreground/40 hover:bg-foreground/5 active:bg-foreground/10 disabled:opacity-50",
};

/* Every size is at least 44px tall, the comfortable touch-target minimum. */
const sizes: Record<ButtonSize, string> = {
  sm: "h-11 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px]",
};

export function buttonStyles({ variant = "primary", size = "md", className }: Style = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & Style;

export function ButtonLink({ variant, size, className, children, ...rest }: AnchorProps) {
  return (
    <a className={buttonStyles({ variant, size, className })} {...rest}>
      {children}
    </a>
  );
}

type NativeProps = ButtonHTMLAttributes<HTMLButtonElement> & Style;

export function Button({ variant, size, className, children, ...rest }: NativeProps) {
  return (
    <button type="button" className={buttonStyles({ variant, size, className })} {...rest}>
      {children}
    </button>
  );
}
