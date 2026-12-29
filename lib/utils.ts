export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatShortIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

