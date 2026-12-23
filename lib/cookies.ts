// Saves the visitor's cookie choice in their browser (localStorage).

export type CookieChoice = {
  statistics: boolean;
  externalMedia: boolean;
};

// Change v1 to v2 when you add a new kind of cookie. Then everyone is asked again.
const STORAGE_KEY = "cookie-choice-v1";

// Ask again after about 6 months.
const MAX_AGE = 1000 * 60 * 60 * 24 * 182;

// The footer sends this signal to open the cookie box again.
export const OPEN_COOKIES_EVENT = "open-cookie-settings";

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIES_EVENT));
}

// Returns the saved choice, or null if the visitor has not chosen yet.
export function getCookieChoice(): CookieChoice | null {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (!saved || Date.now() - saved.savedAt > MAX_AGE) return null;
    return {
      statistics: saved.statistics === true,
      externalMedia: saved.externalMedia === true,
    };
  } catch {
    // Some browsers block storage. Then we treat it as "no choice yet".
    return null;
  }
}

export function saveCookieChoice(choice: CookieChoice) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...choice, savedAt: Date.now() }));
  } catch {
    // Nothing to do: the box will simply show again next time.
  }
}
