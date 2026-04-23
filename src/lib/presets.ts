/**
 * Era/region/technique-based style presets.
 *
 * IMPORTANT: These presets describe *styles* (era, region, technique, theme,
 * cadence, imagery) — never a specific artist. This keeps the app on the safe
 * side of copyright/trademark while still letting users dial in a vibe.
 */

export type StylePreset = {
  id: string;
  label: string;
  era: string;
  category: "rap" | "pop" | "rock" | "country" | "folk" | "rnb" | "other";
  tagline: string;
  /** Rich descriptor injected into the model prompt. Keep punchy + specific. */
  descriptor: string;
};

export const PRESETS: StylePreset[] = [
  {
    id: "golden-age-east-coast",
    label: "Golden Age East Coast",
    era: "Mid-80s – mid-90s",
    category: "rap",
    tagline: "Dense internal rhymes, street narrative, braggadocio",
    descriptor:
      "Mid-80s through mid-90s New York boom-bap. Multisyllabic internal rhymes, layered assonance, punchlines landing on the 4. First-person street narrative, urban imagery (bodegas, project halls, subway cars, fire escapes), braggadocio grounded in technical skill. Moderate tempo, confident pocket, four-bar phrasing. Vocabulary: dense, slang-rich, grounded.",
  },
  {
    id: "west-coast-g-funk",
    label: "West Coast G-Funk",
    era: "Early-to-mid 90s",
    category: "rap",
    tagline: "Laid-back flow, cinematic narrative, funk cadence",
    descriptor:
      "Early-to-mid 90s Los Angeles funk-sampling sound. Laid-back, behind-the-beat flow. Cinematic first-person storytelling with neighborhood detail (palm trees, lowriders, summer heat, block parties). Smooth end rhymes over complex internal ones. Unhurried cadence, open phrasing, drawn-out vowels. Attitude: cool, observed, confident without strain.",
  },
  {
    id: "southern-trap",
    label: "Southern Trap",
    era: "Mid-2000s – present",
    category: "rap",
    tagline: "Triplet flow, hi-hat cadence, flex/ambition",
    descriptor:
      "Mid-2000s+ Atlanta/Memphis sound. Triplet flows riding the hi-hat, ad-lib punctuation, call-and-response within the bar. Themes: hustle, ascension, luxury, loyalty, paranoia. Repetition as emphasis, short emphatic phrases, slurred syllables, stretched final words. Vocabulary: brand names, street code, Southern colloquialisms.",
  },
  {
    id: "conscious-hiphop",
    label: "Conscious Hip-Hop",
    era: "90s – present",
    category: "rap",
    tagline: "Socially aware, metaphor-heavy, introspective",
    descriptor:
      "Socially aware rap centered on systemic critique, identity, history, and self-reflection. Extended metaphors and allegory. Vocabulary draws from literature, philosophy, history, current events. Measured cadence, preference for imagery over volume. Punchlines land via insight, not shock. First-person or observer POV.",
  },
  {
    id: "drill",
    label: "Drill",
    era: "2012 – present",
    category: "rap",
    tagline: "Sliding 808s, terse bars, dark imagery",
    descriptor:
      "Chicago-origin / UK-inflected drill. Terse, clipped bars over sliding 808 cadence. Dark imagery, block-level specificity, coded references, in-crew slang. Aggressive rhythmic stacking, rapid end-rhyme pairs, frequent ad-libs. Themes: territorial, nocturnal, confrontational. Keep it atmospheric rather than literal when possible.",
  },
  {
    id: "uk-grime",
    label: "UK Grime",
    era: "2000s – present",
    category: "rap",
    tagline: "140bpm, rapid syllabic flow, slang-heavy",
    descriptor:
      "UK grime at ~140bpm. Rapid syllabic flow, square-bass cadence, punchy half-bar rhymes. London/estate slang, pirate-radio energy, self-contained bars you could drop in a clash. Themes: technical skill, scene loyalty, urban UK specifics (endz, mandem, roadman vernacular). Aggressive but clever.",
  },
  {
    id: "melodic-emo-rap",
    label: "Melodic / Emo Rap",
    era: "Late 2010s – present",
    category: "rap",
    tagline: "Sung-rapped hooks, vulnerability, inner weather",
    descriptor:
      "Sung-rapped melodic delivery. Vulnerable first-person confession — heartbreak, loneliness, substances, numbness, fame's cost. Repetitive melodic hooks, sparse verses, pitched ad-libs. Vocabulary: emotional, direct, occasionally clichéd on purpose for the hook. Minor-key feel, late-night pacing.",
  },
  {
    id: "abstract-hiphop",
    label: "Abstract / Alternative Hip-Hop",
    era: "Late 90s – present",
    category: "rap",
    tagline: "Surreal imagery, oblique references, unconventional flow",
    descriptor:
      "Abstract/alternative rap. Surreal and oblique imagery, unexpected metaphors, compressed references (literary, visual, cinematic). Flow breaks from the obvious pocket; phrases start and end unpredictably. Observational over confrontational. Welcomes ambiguity — don't resolve every line.",
  },
  {
    id: "old-school-party",
    label: "Old-School Party",
    era: "Late 70s – early 80s",
    category: "rap",
    tagline: "Call-and-response, simple end rhymes, celebratory",
    descriptor:
      "Late 70s / early 80s party-rap origin era. Call-and-response hooks, straightforward end rhymes (often AABB), celebratory MC energy, crowd directives ('throw your hands', 'say ho'). Lyrically light, rhythmically playful, accessible vocabulary. Think block-party mic, not solo booth.",
  },
  {
    id: "pop-hook-driven",
    label: "Modern Pop",
    era: "2010s – present",
    category: "pop",
    tagline: "Hook-first, universal themes, tight syllable count",
    descriptor:
      "Modern pop songwriting. Hook-first structure — memorable chorus with tight syllable count and a clear emotional center. Verses set up the hook; pre-chorus builds. Universal themes (love, longing, arrival, reinvention). Conversational diction, concrete sensory detail, one strong central metaphor per song.",
  },
  {
    id: "indie-folk",
    label: "Indie Folk",
    era: "2000s – present",
    category: "folk",
    tagline: "Poetic imagery, intimate voice, unhurried phrasing",
    descriptor:
      "Intimate indie-folk. Poetic, imagistic writing — weather, rooms, objects, small gestures as emotional proxies. Second-person or diaristic first. Unhurried phrasing, space in the line, soft consonants. Avoid bombast; earn feeling through specificity (the mug on the table, not 'my broken heart').",
  },
  {
    id: "country-storyteller",
    label: "Country Storyteller",
    era: "Timeless",
    category: "country",
    tagline: "Narrative, place-based, plainspoken hooks",
    descriptor:
      "Country storytelling. Clear narrative arc — character, place, incident, turn. Plainspoken diction, concrete geography (county roads, porch lights, pickup beds, river bends). End-rhyme driven, three-chord phrasing. Hook lands as a universal line anyone could underline.",
  },
  {
    id: "rock-anthem",
    label: "Rock Anthem",
    era: "70s – present",
    category: "rock",
    tagline: "Big chorus, driving energy, defiant stance",
    descriptor:
      "Stadium rock anthem. Driving, declarative lines. Big chorus built on a single repeatable phrase. Themes: defiance, freedom, escape, solidarity, coming alive. Muscular end rhymes, short declarative verse lines, chorus earns its repetition. Avoid preciousness.",
  },
  {
    id: "rnb-smooth",
    label: "Smooth R&B",
    era: "90s – present",
    category: "rnb",
    tagline: "Sensual phrasing, extended love metaphor, melodic pocket",
    descriptor:
      "Smooth R&B. Sensual, melodic phrasing. Extended metaphors around intimacy, longing, devotion, or the ache after. Soft consonants, long vowels, runs implied by syllable choice. Vulnerability without apology. Lyric sits in the pocket, not on top of it.",
  },
  {
    id: "punk",
    label: "Punk",
    era: "Late 70s – present",
    category: "rock",
    tagline: "Terse, aggressive, anti-authority",
    descriptor:
      "Punk. Terse, fast, anti-authority. Short declarative lines, few words wasted. Shout-along hooks. Themes: disaffection, scene, rage, rejection of polish. Plain vocabulary, aggressive end rhymes, no filler. The less you say, the more it hits.",
  },
];

export const getPresetById = (id: string): StylePreset | undefined =>
  PRESETS.find((p) => p.id === id);
