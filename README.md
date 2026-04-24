# Lyric Forge

A "help me write my song" web app. Paste a verse and:

- **Improve** — sharpen imagery, tighten rhymes, keep meaning + length
- **Shorten** — cut to the strongest lines
- **Lengthen** — extend the verse with bars that deepen the idea
- **Rewrite in Style** — same core idea, new stylistic shape

Style sources:

- **Your writing samples** — paste up to 3 pieces of your own writing and the
  model will infer your voice (stored only in your browser's localStorage).
- **Preset styles** — curated era / region / technique descriptors (Golden-Age
  East Coast, West Coast G-Funk, Southern Trap, UK Grime, Drill, Conscious
  Hip-Hop, Indie Folk, Country Storyteller, Rock Anthem, Modern Pop, Smooth
  R&B, Punk, and more). No artist names — just style families.
- **Blend** — mix your voice with a preset via a 0–100 slider.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4
- Anthropic Claude via `@anthropic-ai/sdk`
- `zod` for request/response validation

## Run locally

```bash
npm install
cp .env.example .env.local
# put your key in .env.local, OR paste it into the app via the "Set API key"
# button (stored in localStorage only).
npm run dev
```

Then open http://localhost:3000.

## Deploy

Deploy on Vercel. Set `ANTHROPIC_API_KEY` as an environment variable, or let
each user paste their own key into the app via Settings.

## Notes on style

Lyric Forge deliberately avoids naming specific artists. Styles are described
by era, region, cadence, and technique. This keeps the app on the safe side of
copyright and trademark while still letting you dial in a very specific vibe.
