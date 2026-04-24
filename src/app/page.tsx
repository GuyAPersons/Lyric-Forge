"use client";

import { useMemo, useState } from "react";
import { ACTIONS, type Action, type GenerateResponse } from "@/lib/types";
import { PRESETS } from "@/lib/presets";
import { ApiKeyDialog, useStoredApiKey } from "@/components/ApiKeyDialog";
import { SamplesPanel, useStoredSamples } from "@/components/SamplesPanel";
import { StylePicker } from "@/components/StylePicker";

export default function Home() {
  const { apiKey, setApiKey } = useStoredApiKey();
  const { samples, setSamples } = useStoredSamples();

  const [verse, setVerse] = useState("");
  const [selectedPresets, setSelectedPresets] = useState<string[]>([]);
  const [blend, setBlend] = useState<number>(50);
  const [variationCount, setVariationCount] = useState<number>(3);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GenerateResponse | null>(null);
  const [showKeyDialog, setShowKeyDialog] = useState(false);

  const filledSamples = useMemo(
    () => samples.map((s) => s.trim()).filter(Boolean),
    [samples],
  );

  const hasSamples = filledSamples.length > 0;
  const hasPresets = selectedPresets.length > 0;
  const blendApplies = hasSamples && hasPresets;

  async function run(action: Action) {
    setError(null);
    setResult(null);

    if (!verse.trim()) {
      setError("Paste or type a verse first.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          verse,
          action,
          samples: filledSamples,
          presetIds: selectedPresets,
          blend,
          variations: variationCount,
          userApiKey: apiKey || undefined,
        }),
      });
      const data = (await res.json()) as GenerateResponse & { error?: string };
      if (!res.ok) {
        setError(data.error ?? `Request failed with status ${res.status}.`);
        return;
      }
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-full">
      {/* Header */}
      <header className="border-b border-[var(--border)] bg-[var(--surface)]/60 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[var(--accent)] text-black">
              <span className="font-black">♪</span>
            </div>
            <div>
              <div className="text-sm font-semibold tracking-tight">
                Lyric Forge
              </div>
              <div className="text-[11px] text-[var(--muted)]">
                Write, improve, and reshape your verse
              </div>
            </div>
          </div>
          <button
            onClick={() => setShowKeyDialog(true)}
            className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs hover:bg-[var(--surface-2)]"
          >
            {apiKey ? "API key ✓" : "Set API key"}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* Left: verse + actions + output */}
          <section className="space-y-6">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <label
                htmlFor="verse"
                className="mb-2 block text-sm font-medium"
              >
                Your verse
              </label>
              <textarea
                id="verse"
                value={verse}
                onChange={(e) => setVerse(e.target.value)}
                rows={10}
                placeholder={`Paste a verse or type one out.\n\nE.g.\nWalking down the block, sun catching my eye,\nMama on the porch, she ain't saying goodbye…`}
                className="w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-3 font-mono text-sm leading-6 outline-none focus:border-[var(--accent)]"
                maxLength={8000}
              />
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {ACTIONS.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => run(a.id)}
                    disabled={loading || !verse.trim()}
                    title={a.description}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2 text-sm font-medium transition hover:border-[var(--accent)] hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {a.label}
                  </button>
                ))}
                <div className="ml-auto flex items-center gap-2 text-xs text-[var(--muted)]">
                  Variations:
                  <select
                    value={variationCount}
                    onChange={(e) =>
                      setVariationCount(Number(e.target.value))
                    }
                    className="rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2 py-1 text-xs"
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Output */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[var(--muted)]">
                  {loading
                    ? "Generating variations…"
                    : result
                      ? "Variations"
                      : "Output will appear here"}
                </h2>
                {result?.notes && (
                  <span className="text-xs text-[var(--muted)]">
                    {result.notes}
                  </span>
                )}
              </div>

              {error && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
                  <div className="font-medium">Error</div>
                  <div className="mt-1 text-red-200/90">{error}</div>
                  {error.toLowerCase().includes("api key") && (
                    <button
                      onClick={() => setShowKeyDialog(true)}
                      className="mt-2 rounded-md border border-red-500/40 px-2 py-1 text-xs hover:bg-red-500/10"
                    >
                      Set API key
                    </button>
                  )}
                </div>
              )}

              {loading && (
                <div className="space-y-2">
                  {Array.from({ length: variationCount }).map((_, i) => (
                    <div
                      key={i}
                      className="h-32 animate-pulse rounded-xl border border-[var(--border)] bg-[var(--surface)]"
                    />
                  ))}
                </div>
              )}

              {!loading && result?.variations?.length ? (
                <div className="grid gap-3">
                  {result.variations.map((v, i) => (
                    <VariationCard key={i} index={i} text={v} />
                  ))}
                </div>
              ) : null}

              {!loading && !result && !error && (
                <div className="rounded-xl border border-dashed border-[var(--border)] p-8 text-center text-sm text-[var(--muted)]">
                  Pick a style (or use your own samples), paste a verse, and hit{" "}
                  <span className="text-[var(--foreground)]">Improve</span>,{" "}
                  <span className="text-[var(--foreground)]">Shorten</span>,{" "}
                  <span className="text-[var(--foreground)]">Lengthen</span>,
                  or{" "}
                  <span className="text-[var(--foreground)]">
                    Rewrite in Style
                  </span>
                  .
                </div>
              )}
            </div>
          </section>

          {/* Right: style + samples */}
          <aside className="space-y-6">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <StylePicker
                selected={selectedPresets}
                setSelected={setSelectedPresets}
              />
              {selectedPresets.length > 0 && (
                <div className="mt-3 space-y-1">
                  {selectedPresets
                    .map((id) => PRESETS.find((p) => p.id === id))
                    .filter((p): p is NonNullable<typeof p> => !!p)
                    .map((p) => (
                      <div
                        key={p.id}
                        className="text-xs text-[var(--muted)]"
                      >
                        <span className="text-[var(--foreground)]">
                          {p.label}
                        </span>{" "}
                        — {p.tagline}
                      </div>
                    ))}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <SamplesPanel samples={samples} setSamples={setSamples} />
            </div>

            <div
              className={`rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition ${
                blendApplies ? "" : "opacity-50"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Style blend</div>
                  <div className="text-xs text-[var(--muted)]">
                    {blendApplies
                      ? "Blend your voice with the preset styles."
                      : "Add at least one sample and one preset to blend."}
                  </div>
                </div>
                <div className="text-xs text-[var(--muted)]">
                  {100 - blend}% you / {blend}% preset
                </div>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={blend}
                onChange={(e) => setBlend(Number(e.target.value))}
                disabled={!blendApplies}
                className="mt-3 w-full accent-[var(--accent)]"
              />
            </div>
          </aside>
        </div>

        <footer className="mt-12 border-t border-[var(--border)] pt-6 text-center text-xs text-[var(--muted)]">
          Lyric Forge writes in style families, not specific artists. Your writing
          samples are stored in your browser only.
        </footer>
      </main>

      {showKeyDialog && (
        <ApiKeyDialog
          onClose={() => setShowKeyDialog(false)}
          apiKey={apiKey}
          setApiKey={setApiKey}
        />
      )}
    </div>
  );
}

function VariationCard({ index, text }: { index: number; text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="mb-2 flex items-center justify-between">
        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
          Variation {index + 1}
        </div>
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            } catch {
              // ignore
            }
          }}
          className="rounded-md border border-[var(--border)] px-2 py-1 text-[11px] hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="whitespace-pre-wrap font-mono text-sm leading-6">
        {text}
      </pre>
    </div>
  );
}
