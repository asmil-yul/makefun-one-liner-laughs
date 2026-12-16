// One-Liner Laughs: a single funny sentence, at most 200 characters.
// Light, relatable, no wasted words: the silence itself becomes
// the thing that needs checking, eleven times.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string = [
  "I put my phone on silent to concentrate, then checked it eleven times to make sure the silence was working.",
].join("\n");

if (entry.trim().length === 0 || entry.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${entry.length}`);
}
if (entry.includes("\n")) throw new Error("entry must be one line");

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
