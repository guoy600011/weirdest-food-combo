// Defend Your Weirdest Food Combo in One Line — entry program.
//
// Writes the defense, one line, to /output/entry.txt.
// The gate wants UTF-8 text of 1 to 199 characters, not only whitespace,
// so the file holds exactly the line and nothing else: no trailing
// newline, no decoration.
//
// The defense, for fries dipped in a milkshake: it argues the case on
// flavor logic, salt and sweet signing a peace treaty, rather than just
// naming the pairing. The line earns its place by making the strange
// combination sound reasonable.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Fries dipped in a milkshake are not a mistake, they are salt and sweet signing a peace treaty in your mouth.";

// Count code points, not UTF-16 units, so the count matches what the
// gate sees even if a later edit adds an emoji or a curly quote.
const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  throw new Error(`defense is ${chars} characters; the gate wants 1-199`);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
