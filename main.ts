import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep the setup and kicker separate without adding a newline.
const setup = "Don't worry, it's a one-line change: I just moved the database to a folder called 'temp'";
const kicker = "and production agreed — permanently, at 5:01 PM.";
const entry = `${setup} ${kicker}`;
const characterCount = Array.from(entry).length;

// Reject ASCII and Unicode line breaks to enforce a single line.
if (/[\r\n\v\f\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must not contain a line break.");
}
if (characterCount === 0 || characterCount > 140) {
  throw new Error(`Entry must contain 1–140 characters; got ${characterCount}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
