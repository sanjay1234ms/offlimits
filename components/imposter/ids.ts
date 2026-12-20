const PID_KEY = "ol-imp-pid";
export const IMP_NAME_KEY = "ol-imp-name";
export const impHostKey = (code: string) => `ol-imp-host-${code}`;

/** A stable random id for this browser, so a refresh keeps your seat. */
export function imposterPid(): string {
  try {
    const have = localStorage.getItem(PID_KEY);
    if (have && /^[A-Za-z0-9_-]{12,40}$/.test(have)) return have;
    const a = "abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const id = Array.from(crypto.getRandomValues(new Uint8Array(20)), (b) => a[b % a.length]).join("");
    localStorage.setItem(PID_KEY, id);
    return id;
  } catch {
    return "anon" + Math.random().toString(36).slice(2, 16);
  }
}
