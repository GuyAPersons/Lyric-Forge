export type Action = "improve" | "shorten" | "lengthen" | "rewrite";

export const ACTIONS: { id: Action; label: string; description: string }[] = [
  {
    id: "improve",
    label: "Improve",
    description:
      "Sharpen imagery, tighten rhymes, and elevate the verse while keeping meaning and length.",
  },
  {
    id: "shorten",
    label: "Shorten",
    description: "Cut to the strongest lines. Punchier, denser, roughly half the length.",
  },
  {
    id: "lengthen",
    label: "Lengthen",
    description: "Extend naturally — add bars that deepen the idea, not padding.",
  },
  {
    id: "rewrite",
    label: "Rewrite in Style",
    description:
      "Keep the core idea, rewrite in the selected style(s). Biggest stylistic shift.",
  },
];

export type GenerateRequest = {
  verse: string;
  action: Action;
  /** Up to ~3 user writing samples used to infer their personal voice. */
  samples: string[];
  /** IDs of selected style presets (0–2 recommended). */
  presetIds: string[];
  /** Blend 0 (all user voice) → 100 (all preset style). */
  blend: number;
  /** How many variations to return. */
  variations: number;
  /** Optional user-supplied Anthropic key (overrides server env var). */
  userApiKey?: string;
};

export type GenerateResponse = {
  variations: string[];
  notes?: string;
};
