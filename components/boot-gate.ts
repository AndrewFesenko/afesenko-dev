// intro plays once per session, hero waits for it
export const BOOT_KEY = "af-boot-seen";
export const BOOT_EVENT = "af:boot-done";

export function bootSeen(): boolean {
  try {
    return sessionStorage.getItem(BOOT_KEY) === "1";
  } catch {
    return true;
  }
}

export function serverBootSnapshot(): boolean {
  return false;
}

export function subscribeBoot(callback: () => void) {
  window.addEventListener(BOOT_EVENT, callback);
  return () => window.removeEventListener(BOOT_EVENT, callback);
}

export function markBootSeen() {
  try {
    sessionStorage.setItem(BOOT_KEY, "1");
  } catch {
    // storage blocked, replays next visit
  }
}

export function announceBootDone() {
  window.dispatchEvent(new Event(BOOT_EVENT));
}
