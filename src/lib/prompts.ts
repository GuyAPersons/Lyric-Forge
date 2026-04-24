import { type Action } from "./types";
import { getPresetById } from "./presets";

const ACTION_INSTRUCTIONS: Record<Action, string> = {
  improve:
    "Improve the verse. Keep the verse's core meaning and roughly the same length. Sharpen imagery, strengthen rhyme schemes (including internal rhymes where natural), tighten meter, and replace weak lines with stronger ones.",
  shorten:
    "Shorten the verse to roughly half its length. Keep only the strongest lines and ideas. Cut filler, flatten redundancy, and let the hardest imagery land.",
  lengthen:
    "Extend the verse to roughly 1.5–2× its length. New bars must deepen the central idea, add imagery, or escalate emotionally — never padding or restatement.",
  rewrite:
    "Rewrite the verse in the requested style(s) while preserving the core idea or narrative seed. This is the largest stylistic shift — restructure phrasing, rhyme scheme, cadence, and vocabulary to fit the style.",
};

export function buildSystemPrompt(): string {
  return [
    "You are a world-class songwriter and lyricist working as a collaborator.",
    "You write authentic, human, specific lyrics — not generic 'AI lyric' pastiche.",
    "You honor the user's intent and voice. You do not moralize, censor non-violent themes, or water down a style's edge.",
    "",
    "ABSOLUTE RULES:",
    "1. Never reproduce copyrighted lyrics. Never quote, paraphrase closely, or imitate the exact phrasing of any specific published song or artist. Style is a family of techniques, not a copy of any one writer.",
    "2. Never name a specific artist in the output. If asked to write 'like X', translate that to the technique/era/region descriptors provided and write fresh lines.",
    "3. Keep the user's meaning and narrative unless the action explicitly says otherwise.",
    "4. Write actual lyrics — lines broken as they'd appear on a lyric sheet. No commentary, no explanations, no numbered bars, no section labels unless the user's input already had them.",
    "5. Prefer concrete images and specific nouns over abstractions. Earn emotion through detail.",
    "",
    "You will receive: a verse, an action, optional writing samples from the user, and optional style descriptors. Return ONLY the requested number of variations as valid JSON per the user's instructions.",
  ].join("\n");
}

export function buildUserPrompt(params: {
  verse: string;
  action: Action;
  samples: string[];
  presetIds: string[];
  blend: number;
  variations: number;
}): string {
  const { verse, action, samples, presetIds, blend, variations } = params;

  const cleanSamples = samples.map((s) => s.trim()).filter(Boolean);
  const presets = presetIds.map(getPresetById).filter((p) => p !== undefined);

  const parts: string[] = [];

  parts.push(`ACTION: ${action.toUpperCase()}`);
  parts.push(ACTION_INSTRUCTIONS[action]);
  parts.push("");

  parts.push("USER'S VERSE:");
  parts.push("```");
  parts.push(verse.trim());
  parts.push("```");
  parts.push("");

  if (cleanSamples.length > 0 && presets.length > 0) {
    parts.push(
      `STYLE BLEND: ${100 - blend}% user's personal voice (inferred from their samples) / ${blend}% preset style(s).`,
    );
    parts.push(
      "Blend means: lean this many percent toward each source in cadence, vocabulary, imagery, and phrasing. The user's voice should always remain recognizable unless blend is 100.",
    );
    parts.push("");
  } else if (cleanSamples.length > 0) {
    parts.push(
      "STYLE SOURCE: Infer the user's personal writing voice from the samples below. Match their cadence, vocabulary density, typical imagery, rhyme preferences, and emotional register.",
    );
    parts.push("");
  } else if (presets.length > 0) {
    parts.push(
      "STYLE SOURCE: Write in the preset style(s) described below. Do not imitate any specific artist — write fresh lines that embody the technique, era, and imagery conventions of the style.",
    );
    parts.push("");
  } else {
    parts.push(
      "STYLE SOURCE: No style specified — stay close to the verse's existing voice.",
    );
    parts.push("");
  }

  if (cleanSamples.length > 0) {
    parts.push("USER WRITING SAMPLES (their voice to learn from):");
    cleanSamples.forEach((sample, i) => {
      parts.push(`--- Sample ${i + 1} ---`);
      parts.push(sample);
    });
    parts.push("");
  }

  if (presets.length > 0) {
    parts.push("STYLE PRESET DESCRIPTOR(S):");
    presets.forEach((p) => {
      parts.push(`- ${p.label} (${p.era}): ${p.descriptor}`);
    });
    parts.push("");
  }

  parts.push(
    `OUTPUT: Return exactly ${variations} distinct variation(s). Each variation must be a complete rewrite/version of the verse per the action above. The variations should differ meaningfully from each other (different angles, imagery, rhyme choices) — not cosmetic tweaks of the same draft.`,
  );
  parts.push("");
  parts.push(
    'RESPONSE FORMAT: Respond with ONLY a single JSON object, no prose before or after, matching this TypeScript type exactly:',
  );
  parts.push('```json');
  parts.push('{ "variations": ["<lyric text for variation 1>", "<lyric text for variation 2>", ...], "notes": "<optional 1-sentence note about stylistic choices, or omit>" }');
  parts.push('```');
  parts.push(
    "Inside each variation string, preserve line breaks as '\\n'. Do not add numbering, labels, or commentary inside variation strings — just the lyrics.",
  );

  return parts.join("\n");
}
