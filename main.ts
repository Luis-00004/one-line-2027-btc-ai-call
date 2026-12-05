// One Line, 2027: The Bold Bitcoin and AI Call
// Writes a single bold, checkable prediction about Bitcoin and AI in 2027
// to /output/entry.txt.
// Grounded 6 Dec 2026: Bitcoin fell to $40,833 on 5 Dec (lowest since Jan
// 2024), down ~18% from its $51,166 open, with $3.79B liquidated in a day;
// AI agents are already the fastest-growing source of on-chain flow.
// The line commits to two checkable claims with a date: AI agents take
// over half of on-chain volume, and Bitcoin closes 2027 above $150,000.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 31 December 2027, AI agents will execute over half of all on-chain volume and Bitcoin will close the year above $150,000.";

// The bounty wants exactly one line: fail loudly if the sentence ever
// gains a line break, goes empty, or exceeds 180 characters, instead of
// writing a bad entry.
if (!LINE || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-empty line");
}
if (LINE.length > 180) {
  throw new Error(
    `entry line is ${LINE.length} characters, over the 180 limit`,
  );
}

mkdirSync(process.env.MAKEFUN_OUTPUT_DIR || "/output", { recursive: true });
writeFileSync(
  `${process.env.MAKEFUN_OUTPUT_DIR || "/output"}/entry.txt`,
  LINE + "\n",
  "utf8",
);
console.log(
  `wrote ${LINE.length} chars to ${process.env.MAKEFUN_OUTPUT_DIR || "/output"}/entry.txt`,
);
