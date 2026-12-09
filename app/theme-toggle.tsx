"use client";

import { useEffect, useSyncExternalStore } from "react";

const key = "byahram-theme";
const preference = "(prefers-color-scheme: dark)";
let temporaryTheme: "light" | "dark" | undefined;

function getTheme() {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(key);
  } catch {
    // Use the session preference when storage is unavailable.
  }
  return temporaryTheme ?? (saved === "light" || saved === "dark" ? saved :
    matchMedia(preference).matches ? "dark" : "light");
}

function subscribe(listener: () => void) {
  const query = matchMedia(preference);
  const sync = (event: StorageEvent) => {
    if (event.key === key || event.key === null) listener();
  };
  query.addEventListener("change", listener);
  window.addEventListener("storage", sync);
  window.addEventListener(key, listener);
  return () => {
    query.removeEventListener("change", listener);
    window.removeEventListener("storage", sync);
    window.removeEventListener(key, listener);
  };
}

export function ThemeSync() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => null);

  useEffect(() => {
    if (theme) document.documentElement.dataset.theme = theme;
  }, [theme]);

  return null;
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => null);

  function toggle() {
    const next = getTheme() === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(key, next);
      temporaryTheme = undefined;
    } catch {
      temporaryTheme = next;
    }
    window.dispatchEvent(new Event(key));
  }

  const isDark = theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <button className="header-icon" type="button" aria-label={label} title={label} onClick={toggle}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {isDark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
          </>
        ) : (
          <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />
        )}
      </svg>
    </button>
  );
}
