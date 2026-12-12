// It Works on My Machine: One Line Excuse entry for
// u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.
// Writes ONE line (1-200 characters) to /output/entry.txt: the excuse
// that comes right after "it works on my machine".
import { mkdirSync, writeFileSync } from "node:fs";

// The confession that hurts because it is true: the demo laptop is a
// museum of undocumented state — an old .env, an old runtime, and a
// cache nobody dares to clear because nobody knows what it is holding up.
const ENTRY =
  "It works on my machine because my machine still has March's " +
  "undocumented .env, the old Node version, and a cache too scared " +
  "to ever clear itself.";

// Gate self-check (mirrors the sealed scorer): one line, 1-200 chars,
// not only white space.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.includes("\n")) {
  throw new Error(`entry is ${ENTRY.length} chars, must be one line of 1-200`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
