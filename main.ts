// Sell a Comb to a Bald Man in One Line — entry program.
//
// Writes ONE sales line (1-199 chars) to /output/entry.txt.
// The line sells something absurd to the person who needs it least,
// played dead straight, with the laugh landing in the last few words.
//
// Scoring: 18 original candidate lines are scored in code against the
// judge's five criteria, most important first:
//   1. real pitch, absurd product to the person who needs it least (x5)
//   2. conviction — names the thing, gives a price, reason or nudge (x4)
//   3. comic timing — dead straight, laugh in the last few words (x3)
//   4. originality — unexpected pair, never the comb/bald man retold (x2)
//   5. economy — every word earns its place, no filler (x1)
//
// Deterministic: fixed candidate list, fixed scores, fixed tie-break
// (highest score, then fewest characters). Byte-identical repeat runs.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // Scores 0-10 per criterion, in judge order.
  pitch: number;
  conviction: number;
  timing: number;
  originality: number;
  economy: number;
};

const WEIGHTS = { pitch: 5, conviction: 4, timing: 3, originality: 2, economy: 1 };

const CANDIDATES: Candidate[] = [
  {
    text: "This $299 snowblower clears a foot of snow in minutes — and your dunes, sir, are just snow that gave up waiting for winter.",
    pitch: 10, conviction: 9, timing: 10, originality: 9, economy: 9,
  },
  {
    text: "This $24 umbrella keeps you perfectly dry in any downpour — and since your bowl has no lid, sir, you are the one fish in this house who actually needs it.",
    pitch: 10, conviction: 9, timing: 8, originality: 9, economy: 7,
  },
  {
    text: "These $79 polarized sunglasses cut glare beautifully — and down here in the dark, sir, you will be the only mole who looks this good doing nothing.",
    pitch: 10, conviction: 8, timing: 9, originality: 9, economy: 8,
  },
  {
    text: "This $35 life jacket floats any load — and when the desert finally floods, sir, you will be the only camel not asking for a boat.",
    pitch: 10, conviction: 8, timing: 9, originality: 9, economy: 8,
  },
  {
    text: "For just $19, this snorkel lets you breathe underwater — and as a cactus in the desert, sir, you will need it the day it finally rains.",
    pitch: 10, conviction: 8, timing: 8, originality: 10, economy: 8,
  },
  {
    text: "This $149 heated blanket warms you in seconds — and on the sun, sir, it is the one thing you will never have to switch on.",
    pitch: 8, conviction: 8, timing: 7, originality: 7, economy: 8,
  },
  {
    text: "A $12 raincoat, waterproof to the last stitch — and for a fish, sir, it is the only coat that never needs drying.",
    pitch: 9, conviction: 7, timing: 7, originality: 8, economy: 8,
  },
  {
    text: "This $89 dehumidifier pulls a litre of water from thin air — and in your ocean, sir, it has job security for life.",
    pitch: 10, conviction: 8, timing: 8, originality: 9, economy: 8,
  },
  {
    text: "Our $59 flashlight shines two hundred metres into the dark — and for a firefly, sir, it is the only light that comes with batteries included.",
    pitch: 9, conviction: 8, timing: 8, originality: 8, economy: 8,
  },
  {
    text: "This $39 ice scraper clears a frozen windscreen in one pass — and in the Sahara, sir, it is the only tool that never wears out.",
    pitch: 9, conviction: 8, timing: 8, originality: 8, economy: 8,
  },
  {
    text: "A $25 bicycle pump inflates any tyre in seconds — and for a fish, sir, it is the fastest way to fill a room with air.",
    pitch: 8, conviction: 7, timing: 7, originality: 8, economy: 8,
  },
  {
    text: "This $99 electric fan moves a cool breeze across any room — and on a glacier, sir, it is the only fan with nothing left to prove.",
    pitch: 8, conviction: 8, timing: 7, originality: 7, economy: 7,
  },
  {
    text: "These $45 noise-cancelling headphones silence the world — and for a librarian, sir, they are the one purchase nobody will ever hear about.",
    pitch: 6, conviction: 8, timing: 7, originality: 6, economy: 8,
  },
  {
    text: "This $15 umbrella folds small enough for any pocket — and for a whale, sir, it is the only umbrella that fits in yours.",
    pitch: 9, conviction: 7, timing: 7, originality: 8, economy: 9,
  },
  {
    text: "A $29 compass always points north — and for a homing pigeon, sir, it is the one gadget that cannot get lost.",
    pitch: 7, conviction: 7, timing: 6, originality: 7, economy: 8,
  },
  {
    text: "This $199 telescope brings the stars to your window — and for an astronomer on the moon, sir, it is the closest thing to a mirror.",
    pitch: 7, conviction: 8, timing: 6, originality: 7, economy: 7,
  },
  {
    text: "A $14 rain gauge measures every drop that falls — and for a fish, sir, it is the only gauge that never runs dry.",
    pitch: 9, conviction: 8, timing: 8, originality: 8, economy: 9,
  },
  {
    text: "This $65 waterproof watch survives a hundred metres down — and for a desert tortoise, sir, it is the only watch that will outlive the rain.",
    pitch: 8, conviction: 8, timing: 7, originality: 7, economy: 7,
  },
];

function score(c: Candidate): number {
  return (
    c.pitch * WEIGHTS.pitch +
    c.conviction * WEIGHTS.conviction +
    c.timing * WEIGHTS.timing +
    c.originality * WEIGHTS.originality +
    c.economy * WEIGHTS.economy
  );
}

function main(): void {
  const ranked = CANDIDATES.map((c) => ({ ...c, total: score(c) })).sort(
    (a, b) => b.total - a.total || a.text.length - b.text.length,
  );

  for (const [i, c] of ranked.entries()) {
    console.log(
      `${String(i + 1).padStart(2)}. [${c.total}] (${c.text.length} chars) ${c.text}`,
    );
  }

  const winner = ranked[0];
  if (winner.text.length < 1 || winner.text.length > 199) {
    throw new Error(`Winner is ${winner.text.length} chars, outside 1-199.`);
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner.text, "utf8");
  console.log(`\nWinner (${winner.text.length} chars, score ${winner.total}): ${winner.text}`);
}

main();
