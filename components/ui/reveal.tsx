"use client";

import { MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children?: ReactNode;
  className?: string;
  /** Extra delay in seconds once the element scrolls into view. */
  delay?: number;
  distance?: number;
};

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Fades and lifts content in the first time it scrolls into view.
 *
 * Content that is already inside the viewport when the page loads is left
 * exactly as the server rendered it. Only what sits below the fold gets a
 * hidden starting state, so a failed or blocked script can never leave
 * visible content invisible.
 */
export function Reveal({ children, className, delay = 0, distance = 20 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [armed, setArmed] = useState(false);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });

  useEffect(() => {
    const el = ref.current;
    if (el && !reduceMotion && el.getBoundingClientRect().top >= window.innerHeight) setArmed(true);
  }, [reduceMotion]);

  const hidden = armed && !inView;

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      animate={{ opacity: hidden ? 0 : 1, y: hidden ? distance : 0 }}
      transition={
        hidden
          ? { duration: 0 }
          : { duration: 0.7, delay, ease: EASE }
      }
    >
      {children}
    </motion.div>
  );
}

/** Applies the reduced-motion preference to every motion component beneath it. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
