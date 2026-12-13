"use client";

import { useEffect, useEffectEvent, type RefObject } from "react";

const FOCUSABLE =
  "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

let scrollLocks = 0;

/** Locks page scrolling; nested locks (a dialog opened from a dialog) each count. */
function lockScroll() {
  scrollLocks += 1;
  if (scrollLocks === 1) document.body.style.overflow = "hidden";
}

function unlockScroll() {
  scrollLocks = Math.max(0, scrollLocks - 1);
  if (scrollLocks === 0) document.body.style.overflow = "";
}

type FocusTrapOptions = {
  open: boolean;
  panelRef: RefObject<HTMLElement | null>;
  /** Called on Escape. */
  onClose: () => void;
  /** Element that gets focus back when the user closes the dialog with the keyboard. */
  returnFocusRef?: RefObject<HTMLElement | null>;
  /** Focus this element first instead of the first focusable one. */
  initialFocusSelector?: string;
};

/**
 * Behaviour shared by every dialog on the site: scroll lock, initial focus,
 * Escape to close, Tab kept inside the panel, and focus returned to the trigger.
 */
export function useFocusTrap({ open, panelRef, onClose, returnFocusRef, initialFocusSelector }: FocusTrapOptions) {
  // Always the latest callback, without re-running the effect when the caller re-renders.
  const close = useEffectEvent(onClose);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    if (!panel) return;

    lockScroll();
    const initial =
      (initialFocusSelector ? panel.querySelector<HTMLElement>(initialFocusSelector) : null) ??
      panel.querySelector<HTMLElement>(FOCUSABLE);
    initial?.focus({ preventScroll: true });

    // A panel that fades in cannot take focus in the frame it opens: try again on the
    // next frames while focus is still outside the panel.
    let frame = 0;
    let attempts = 0;
    const focusInitial = () => {
      attempts += 1;
      if (!initial || panel.contains(document.activeElement)) return;
      initial.focus({ preventScroll: true });
      if (!panel.contains(document.activeElement) && attempts < 10) frame = requestAnimationFrame(focusInitial);
    };
    frame = requestAnimationFrame(focusInitial);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        returnFocusRef?.current?.focus({ preventScroll: true });
        close();
        return;
      }
      if (event.key !== "Tab") return;
      // Only elements that take part in layout can receive focus.
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) {
        event.preventDefault();
        return;
      }
      const active = document.activeElement;
      // Focus outside the panel (or on the panel itself) goes to its first or last element.
      if (!panel.contains(active) || active === panel) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      unlockScroll();
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, panelRef, returnFocusRef, initialFocusSelector]);
}

/** Puts focus back on the trigger; used when a dialog is dismissed with the pointer. */
export function restoreFocus(ref: RefObject<HTMLElement | null> | undefined) {
  ref?.current?.focus({ preventScroll: true });
}
