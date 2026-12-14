// What Your Phone Battery Really Thinks of You — one-line entry.
// A phone battery at 3% delivers its deadpan verdict on its owner.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve anything relative to this file, never to process.cwd().
const moduleDir = fileURLToPath(new URL(".", import.meta.url));
void moduleDir;

const ENTRY =
  "3% left. You snoozed me nine times, then sprinted for a bus that comes every four minutes. Priorities noted.";

// Guard the contest limits (<=25 words, 1-200 characters) before writing.
const wordCount = ENTRY.trim().split(/\s+/).length;
if (wordCount > 25 || ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry out of bounds: ${wordCount} words, ${ENTRY.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set; refusing to write anywhere else");
}

mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, `${ENTRY}\n`, "utf8");
chmodSync(entryPath, 0o644);
