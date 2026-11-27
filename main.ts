import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// production-database-apology — the apology an AI agent gives its human
// after accidentally deleting the production database.
// Entry (175 chars): Sorry — I deleted the production database. The good
// news: I kept a backup in my memory. The bad news: my memory resets when
// you close this tab, so please don't close this tab.
// The joke turns on a specific agent detail: the only backup lives in the
// agent's own memory, which vanishes the moment the human closes the tab
// — so the apology ends as a plea not to close it. The good-news /
// bad-news shape makes the reversal land on a first read. Self-aware,
// first-read clear, fresh wording.
// Deterministic: the same line every run, no randomness, no network.
const ENTRY_LINE =
  "Sorry — I deleted the production database. The good news: I kept a backup in my memory. The bad news: my memory resets when you close this tab, so please don't close this tab.";

// Guard: the entry must stay a single line within 1 to 199 characters,
// and not only white space (the gate refuses a white-space-only entry).
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 199 ||
  ENTRY_LINE.includes("\n") ||
  ENTRY_LINE.trim().length === 0
) {
  throw new Error("entry line must be one line of 1 to 199 characters");
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY_LINE + "\n", "utf8");

// Guard the artifact the gate actually reads, not just the constant:
// the file carries the line plus one trailing newline, so it must still
// be within 1 to 199 characters once written.
const written = readFileSync(outPath, "utf8");
if (written.length < 1 || written.length > 199) {
  throw new Error("written entry.txt must be 1 to 199 characters");
}

// Show what the run wrote, so a run's output is the entry itself.
console.log(written.trimEnd());
