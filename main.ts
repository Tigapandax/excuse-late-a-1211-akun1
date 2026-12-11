import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry = "Sorry — my elevator stopped at every floor to let nobody out, twice, like it was making a point.";
const MAX = 120;

function gateOk(t: string): boolean {
  return t.length >= 1 && t.length <= MAX && t.trim().length > 0 && !t.includes("\n");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
const file = join(dir, "entry.txt");
writeFileSync(file, entry, "utf8");
const back = readFileSync(file, "utf8");
if (back !== entry) throw new Error("read-back mismatch");
if (!gateOk(entry)) throw new Error("entry fails gate");
if (gateOk("x".repeat(MAX + 1))) throw new Error("gate should reject overlong text");
if (gateOk("two\nlines")) throw new Error("gate should reject multi-line text");
console.log(entry);
console.log(`chars: ${entry.length}/${MAX}`);
