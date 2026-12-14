// What Your Phone Battery Really Thinks of You — make.fun entry program (remake).
// Writes one line (25 words or fewer, 1-200 UTF-8 characters) in the voice
// of a phone battery at 3% charge to <MAKEFUN_OUTPUT_DIR or /output>/entry.txt.
// Node stdlib only, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm at 3% because you charged the power bank overnight instead of me — it's still at home.";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`line must be 1-200 characters, got ${chars}`);
  }
  const words = LINE.trim().split(/\s+/).length;
  if (words > 25) {
    throw new Error(`line must be 25 words or fewer, got ${words}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (!LINE.includes("3%")) {
    throw new Error("line must speak as a battery at 3% charge");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const text = chars + 1 <= 200 ? LINE + "\n" : LINE;
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

main();
