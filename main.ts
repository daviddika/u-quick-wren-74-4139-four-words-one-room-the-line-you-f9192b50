// SPDX-License-Identifier: MIT
// Four Words, One Room: The Line You Said Out Loud
// make.fun entry (Node 22, standard library only).
// Writes one quoted line (<=140 characters) to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). Deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, as said — drafted in the build session, not copied from anywhere.
const ENTRY = '"Sorry, I thought this was the meeting where we complain."';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Self-check the gate: 1-140 characters, not only whitespace.
function validate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry length ${text.length} is outside the 1-140 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
}

validate(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
