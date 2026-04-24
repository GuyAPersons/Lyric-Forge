"use client";

import { useCallback, useSyncExternalStore } from "react";

const CUSTOM_EVENT = "lyricforge:storage";

function subscribe(key: string, callback: () => void) {
  const crossTab = (e: StorageEvent) => {
    if (e.key === key || e.key === null) callback();
  };
  const sameTab = (e: Event) => {
    if ((e as CustomEvent<string>).detail === key) callback();
  };
  window.addEventListener("storage", crossTab);
  window.addEventListener(CUSTOM_EVENT, sameTab as EventListener);
  return () => {
    window.removeEventListener("storage", crossTab);
    window.removeEventListener(CUSTOM_EVENT, sameTab as EventListener);
  };
}

function notify(key: string) {
  window.dispatchEvent(new CustomEvent(CUSTOM_EVENT, { detail: key }));
}

export function useLocalStorageString(
  key: string,
  fallback = "",
): [string, (value: string) => void] {
  const subscribeFn = useCallback(
    (cb: () => void) => subscribe(key, cb),
    [key],
  );
  const getSnapshot = useCallback(() => {
    try {
      return localStorage.getItem(key) ?? fallback;
    } catch {
      return fallback;
    }
  }, [key, fallback]);
  const getServerSnapshot = useCallback(() => fallback, [fallback]);

  const value = useSyncExternalStore(
    subscribeFn,
    getSnapshot,
    getServerSnapshot,
  );

  const setValue = useCallback(
    (next: string) => {
      try {
        if (next) localStorage.setItem(key, next);
        else localStorage.removeItem(key);
      } catch {
        // ignore
      }
      notify(key);
    },
    [key],
  );

  return [value, setValue];
}

export function useLocalStorageJSON<T>(
  key: string,
  fallback: T,
  validate: (raw: unknown) => T | null,
): [T, (value: T) => void] {
  const subscribeFn = useCallback(
    (cb: () => void) => subscribe(key, cb),
    [key],
  );
  const getSnapshot = useCallback(() => {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return JSON.stringify(fallback);
      return raw;
    } catch {
      return JSON.stringify(fallback);
    }
  }, [key, fallback]);
  const getServerSnapshot = useCallback(
    () => JSON.stringify(fallback),
    [fallback],
  );

  const rawValue = useSyncExternalStore(
    subscribeFn,
    getSnapshot,
    getServerSnapshot,
  );

  let parsed: T = fallback;
  try {
    const candidate = JSON.parse(rawValue) as unknown;
    const validated = validate(candidate);
    if (validated !== null) parsed = validated;
  } catch {
    parsed = fallback;
  }

  const setValue = useCallback(
    (next: T) => {
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // ignore
      }
      notify(key);
    },
    [key],
  );

  return [parsed, setValue];
}
