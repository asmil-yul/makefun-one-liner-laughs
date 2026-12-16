// A beginner-friendly one-liner: the twist is that silencing
// the phone creates a brand-new thing to keep checking.
import { mkdirSync as ensureDir, writeFileSync as saveFile } from "node:fs";
import { join as pathJoin } from "node:path";

const joke =
  "I put my phone on silent to concentrate, then checked it eleven times to make sure the silence was working.";

if (joke.trim().length === 0 || joke.length > 200 || joke.includes("\n")) {
  throw new Error("a one-liner must be a single line of at most 200 characters");
}

// The harness may redirect output; otherwise write to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
ensureDir(outputDir, { recursive: true });
saveFile(pathJoin(outputDir, "entry.txt"), joke + "\n", "utf8");
console.log(joke);
