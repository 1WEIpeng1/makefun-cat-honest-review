// Your Cat's Honest Review of You — make.fun bounty u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af
// A house cat's honest review of its human: late food, shut doors, a laptop
// for a bed, and a 3 a.m. zoomies policy that is not up for discussion.
// Gate (competition.yaml): /output/entry.txt must be 1-120 UTF-8 characters,
// not only white space.
// The grader runs this with Node 22; locally set MAKEFUN_OUTPUT_DIR to test.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Food: late. Doors: shut. My bed is a laptop that types back. 3 a.m. zoomies continue — two stars. Would nap again.";

// Gate from the competition: 1-120 characters. Guard keeps a safety margin
// under the cap.
const MAX_CHARS = 115;

function main(): void {
  const line = LINE.trim().replace(/\s+/g, " ");
  if (line.length === 0) throw new Error("line is empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} characters, over the ${MAX_CHARS} guard`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // The line must read as one complete sentence, so a truncated or malformed
  // copy fails loudly instead of reaching the judge.
  if (!line.endsWith(".")) {
    throw new Error("line must end on a complete sentence");
  }
  // The brief requires all four subjects in the one line: the food service,
  // the closed doors, the laptop that is now a bed, and the 3 a.m. zoomies.
  // A future edit that drops one of them must fail loudly here.
  const required = ["Food", "Doors", "laptop", "zoomies"];
  for (const subject of required) {
    if (!line.includes(subject)) {
      throw new Error(`line is missing required subject: ${subject}`);
    }
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, { encoding: "utf8", mode: 0o644 });
  // Read back what was written: a partial or mangled write must fail loudly
  // here instead of shipping a bad entry.txt to the judge.
  if (readFileSync(outPath, "utf8") !== line) {
    throw new Error("entry.txt on disk does not match the validated line");
  }
}

main();
