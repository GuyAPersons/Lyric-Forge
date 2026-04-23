import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { buildSystemPrompt, buildUserPrompt } from "@/lib/prompts";
import { type GenerateResponse } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RequestSchema = z.object({
  verse: z.string().min(1, "Verse is required.").max(8000),
  action: z.enum(["improve", "shorten", "lengthen", "rewrite"]),
  samples: z.array(z.string().max(8000)).max(5).default([]),
  presetIds: z.array(z.string().max(64)).max(3).default([]),
  blend: z.number().min(0).max(100).default(50),
  variations: z.number().int().min(1).max(4).default(3),
  userApiKey: z.string().optional(),
});

const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-5";
const MAX_TOKENS = 2048;

function extractJson(text: string): unknown {
  // Strip ```json ... ``` fences if present, then parse the largest JSON object.
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  const candidate = fenced ? fenced[1] : text;
  const trimmed = candidate.trim();
  // Find the first { and the matching last }
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start === -1 || end === -1 || end < start) {
    throw new Error("Model returned no JSON object.");
  }
  return JSON.parse(trimmed.slice(start, end + 1));
}

const ModelOutputSchema = z.object({
  variations: z.array(z.string()).min(1),
  notes: z.string().optional(),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = RequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request.", issues: parsed.error.issues },
      { status: 400 },
    );
  }

  const { verse, action, samples, presetIds, blend, variations, userApiKey } =
    parsed.data;

  const apiKey = (userApiKey?.trim() || process.env.ANTHROPIC_API_KEY || "").trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        error:
          "No Anthropic API key configured. Set ANTHROPIC_API_KEY on the server, or paste your own key in Settings.",
      },
      { status: 401 },
    );
  }

  const client = new Anthropic({ apiKey });

  const system = buildSystemPrompt();
  const userPrompt = buildUserPrompt({
    verse,
    action,
    samples,
    presetIds,
    blend,
    variations,
  });

  try {
    const message = await client.messages.create({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      system,
      messages: [{ role: "user", content: userPrompt }],
    });

    const textBlock = message.content.find((b) => b.type === "text");
    if (!textBlock || textBlock.type !== "text") {
      return NextResponse.json(
        { error: "Model returned no text output." },
        { status: 502 },
      );
    }

    let raw: unknown;
    try {
      raw = extractJson(textBlock.text);
    } catch (err) {
      return NextResponse.json(
        {
          error: "Failed to parse model output as JSON.",
          detail: err instanceof Error ? err.message : String(err),
          rawPreview: textBlock.text.slice(0, 500),
        },
        { status: 502 },
      );
    }

    const modelParsed = ModelOutputSchema.safeParse(raw);
    if (!modelParsed.success) {
      return NextResponse.json(
        {
          error: "Model output did not match expected schema.",
          issues: modelParsed.error.issues,
        },
        { status: 502 },
      );
    }

    const resp: GenerateResponse = {
      variations: modelParsed.data.variations,
      notes: modelParsed.data.notes,
    };
    return NextResponse.json(resp);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    // Surface Anthropic auth errors clearly.
    const status =
      err instanceof Anthropic.APIError && typeof err.status === "number"
        ? err.status
        : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
