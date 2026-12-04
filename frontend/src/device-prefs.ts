// Settings that each device keeps for itself in the browser's storage.
// Storage can be missing or blocked (private windows, some web views); the
// card then uses the defaults and forgets a change when the page reloads.

export const RAIL_COLLAPSED_KEY = "camera-hub-rail-collapsed";
export const ALERTS_COLLAPSED_KEY = "camera-hub-alerts-collapsed";
export const PINNED_KEY = "camera-hub-pinned";

export function readFlag(key: string): boolean {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

export function writeFlag(key: string, on: boolean): void {
  try {
    localStorage.setItem(key, on ? "1" : "0");
  } catch {
    // Not remembered; it still works for this page.
  }
}

export function readList(key: string): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function writeList(key: string, list: readonly string[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // Not remembered; it still works for this page.
  }
}
