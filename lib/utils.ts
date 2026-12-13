/** Joins class names, dropping anything falsy. Keeps the dependency list empty. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
