"use client";

import { PRESETS, type StylePreset } from "@/lib/presets";

const MAX_SELECT = 2;

function groupByCategory(presets: StylePreset[]) {
  const groups: Record<string, StylePreset[]> = {};
  for (const p of presets) {
    (groups[p.category] ??= []).push(p);
  }
  return groups;
}

const CATEGORY_LABELS: Record<string, string> = {
  rap: "Rap / Hip-Hop",
  pop: "Pop",
  rock: "Rock",
  country: "Country",
  folk: "Folk / Indie",
  rnb: "R&B",
  other: "Other",
};

export function StylePicker({
  selected,
  setSelected,
}: {
  selected: string[];
  setSelected: (next: string[]) => void;
}) {
  const groups = groupByCategory(PRESETS);

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((x) => x !== id));
    } else {
      if (selected.length >= MAX_SELECT) {
        // Replace the oldest selection.
        setSelected([...selected.slice(1), id]);
      } else {
        setSelected([...selected, id]);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium">Preset styles</div>
          <div className="text-xs text-[var(--muted)]">
            Pick up to {MAX_SELECT}. Mix two to blend them.
          </div>
        </div>
        <div className="text-xs text-[var(--muted)]">
          {selected.length}/{MAX_SELECT}
        </div>
      </div>

      <div className="space-y-4">
        {Object.entries(groups).map(([category, presets]) => (
          <div key={category}>
            <div className="mb-2 text-[11px] uppercase tracking-wider text-[var(--muted)]">
              {CATEGORY_LABELS[category] ?? category}
            </div>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => {
                const active = selected.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => toggle(p.id)}
                    title={p.tagline}
                    className={`group rounded-full border px-3 py-1.5 text-xs transition ${
                      active
                        ? "border-[var(--accent)] bg-[var(--accent)] text-black"
                        : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--foreground)] hover:border-[var(--accent)]"
                    }`}
                  >
                    <span className="font-medium">{p.label}</span>
                    <span
                      className={`ml-2 text-[10px] ${active ? "text-black/60" : "text-[var(--muted)]"}`}
                    >
                      {p.era}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
