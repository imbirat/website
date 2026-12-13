"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const currentYear = () => new Date().getFullYear();

/**
 * Renders the current year. Static HTML carries the year the page was built
 * in; after hydration the visitor's own year is used, so the copyright line
 * never goes stale.
 */
export function CurrentYear() {
  const year = useSyncExternalStore(subscribe, currentYear, currentYear);
  return <>{year}</>;
}
