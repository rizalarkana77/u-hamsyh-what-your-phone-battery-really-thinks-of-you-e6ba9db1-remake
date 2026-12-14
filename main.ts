// Remake entry for "What Your Phone Battery Really Thinks of You".
// The battery gets one sentence. It spends it on the power bank:
// charged all night, left at home, while the phone dies at 3%.
// Output goes to entry.txt under MAKEFUN_OUTPUT_DIR (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const verdict = [
  "I'm at 3% because you charged the power bank overnight",
  "instead of me — it's still at home.",
].join(" ");

// Gate checks, mirroring the competition caps: one line, at most
// 25 words, inside 1-200 UTF-8 characters including the newline.
const problems: string[] = [];
if (!verdict.startsWith("I'm at 3%")) problems.push("must open at 3%");
if ([...verdict].length > 199) problems.push("over the character gate");
if (verdict.split(" ").length > 25) problems.push("over 25 words");
if (problems.length > 0) throw new Error(problems.join("; "));

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), verdict + "\n", "utf8");
