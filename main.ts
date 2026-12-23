import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 200;

// Final (150/200, 75%): appraisal verdict up front, receipts are the
// exact 11:47 watering after 19 days in Lisbon and the $34.99 LED that
// was never plugged in. The plant has already acted — it accepted
// Priya's windowsill — so the review ends with the verdict, not a plea:
// "Replace manager." Gate: one line, 1-200 chars, UTF-8, no trailing
// newline; the named manager and the replacement verdict carry the gag.
const ENTRY =
  "Marcus — Does Not Meet Expectations. Watered 11:47 after 19 days in Lisbon; $34.99 LED never plugged in. Accepted Priya's windowsill. Replace manager.";

function check(text: string): number {
  const length = [...text].length;
  if (length === 0) throw new Error("entry is empty");
  if (length > LIMIT) throw new Error(`entry is ${length} chars, limit ${LIMIT}`);
  if (/[\r\n]/.test(text)) throw new Error("entry must be one line");
  if (text.trim() !== text) throw new Error("entry has edge whitespace");
  return length;
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || join(here, "output");
const length = check(ENTRY);
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`entry.txt written: ${length}/${LIMIT} characters`);
