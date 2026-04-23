"use client";

import { useLocalStorageJSON } from "@/lib/useLocalStorage";

const STORAGE_KEY = "lyricforge:samples";
const MAX_SAMPLES = 3;
const MAX_SAMPLE_LEN = 6000;

function normalize(next: string[]): string[] {
  const out = next.slice(0, MAX_SAMPLES).map((s) => s.slice(0, MAX_SAMPLE_LEN));
  while (out.length < MAX_SAMPLES) out.push("");
  return out;
}

function validateSamples(raw: unknown): string[] | null {
  if (
    Array.isArray(raw) &&
    raw.every((s): s is string => typeof s === "string")
  ) {
    return normalize(raw);
  }
  return null;
}

const DEFAULT_SAMPLES: string[] = ["", "", ""];

export function useStoredSamples() {
  const [samples, setSamplesRaw] = useLocalStorageJSON<string[]>(
    STORAGE_KEY,
    DEFAULT_SAMPLES,
    validateSamples,
  );
  const setSamples = (next: string[]) => setSamplesRaw(normalize(next));
  return { samples, setSamples };
}

export function SamplesPanel({
  samples,
  setSamples,
}: {
  samples: string[];
  setSamples: (next: string[]) => void;
}) {
  const filledCount = samples.filter((s) => s.trim().length > 0).length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium">Your writing samples</div>
          <div className="text-xs text-[var(--muted)]">
            Up to 3 samples of your own lyrics. Stored only in your browser.
          </div>
        </div>
        <div className="text-xs text-[var(--muted)]">
          {filledCount}/{MAX_SAMPLES}
        </div>
      </div>

      {samples.map((sample, i) => (
        <div key={i} className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-xs text-[var(--muted)]">
              Sample {i + 1}
            </label>
            {sample.trim().length > 0 && (
              <button
                onClick={() => {
                  const next = [...samples];
                  next[i] = "";
                  setSamples(next);
                }}
                className="text-xs text-[var(--muted)] underline hover:text-red-300"
              >
                clear
              </button>
            )}
          </div>
          <textarea
            value={sample}
            onChange={(e) => {
              const next = [...samples];
              next[i] = e.target.value;
              setSamples(next);
            }}
            rows={4}
            placeholder="Paste a piece of your own writing…"
            className="w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 font-mono text-sm outline-none focus:border-[var(--accent)]"
            maxLength={MAX_SAMPLE_LEN}
          />
        </div>
      ))}
    </div>
  );
}
