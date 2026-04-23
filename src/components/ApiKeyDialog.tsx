"use client";

import { useState } from "react";
import { useLocalStorageString } from "@/lib/useLocalStorage";

const STORAGE_KEY = "lyricforge:anthropic_api_key";

export function useStoredApiKey() {
  const [apiKey, setApiKey] = useLocalStorageString(STORAGE_KEY, "");
  return { apiKey, setApiKey };
}

export function ApiKeyDialog({
  onClose,
  apiKey,
  setApiKey,
}: {
  onClose: () => void;
  apiKey: string;
  setApiKey: (value: string) => void;
}) {
  const [draft, setDraft] = useState(apiKey);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold">Anthropic API key</h2>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Paste your key to use Lyric Forge with your own Anthropic account. Stored
          only in your browser&apos;s localStorage — never sent anywhere except the
          Anthropic API (via this app&apos;s server route). Get a key at{" "}
          <a
            href="https://console.anthropic.com/settings/keys"
            target="_blank"
            rel="noreferrer"
            className="text-[var(--accent)] underline"
          >
            console.anthropic.com
          </a>
          .
        </p>
        <input
          type="password"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="sk-ant-..."
          autoComplete="off"
          className="mt-4 w-full rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 font-mono text-sm outline-none focus:border-[var(--accent)]"
        />
        <div className="mt-5 flex justify-end gap-2">
          <button
            className="rounded-lg border border-[var(--border)] bg-transparent px-4 py-2 text-sm hover:bg-[var(--surface-2)]"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="rounded-lg border border-[var(--border)] bg-transparent px-4 py-2 text-sm text-red-300 hover:bg-[var(--surface-2)]"
            onClick={() => {
              setApiKey("");
              onClose();
            }}
          >
            Clear
          </button>
          <button
            className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-black hover:bg-[var(--accent-hover)]"
            onClick={() => {
              setApiKey(draft.trim());
              onClose();
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
