// Placard from 3026 — museum wall card for a 2026 television remote control.
//
// The program writes one single-sentence wall card to /output/entry.txt.
// The card text is embedded here so the program is self-contained: the
// repository also ships entry.txt with the identical text, and the two
// are checked byte-for-byte against each other before submission.

import { mkdirSync, writeFileSync } from "node:fs";

// The wall card. One sentence, flat curatorial voice, no winking.
const WALL_CARD =
  "Remote control, 2026: a black plastic wand of forty-one buttons, " +
  "of which its owners pressed six, used to command the television " +
  "from across the room, kept in the gap between the sofa cushions, " +
  "and struck against the palm when its batteries died.";

function main(): void {
  const text = WALL_CARD.trim();

  if (text.length === 0 || text.length > 280) {
    throw new Error(`wall card must be 1-280 characters, got ${text.length}`);
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text + "\n", "utf8");
  console.log(`wrote /output/entry.txt (${text.length} characters)`);
}

main();
