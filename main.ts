// The Useless Invention Pitch Tank: one spoken pitch, written to entry.txt.
// The whole pitch is a single fixed string below, so the program is fully
// deterministic: no randomness, no network, no clock, no input at all.
// The output directory comes from MAKEFUN_OUTPUT_DIR, falling back
// to a local out/ directory for manual runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: the Pocket Umbrella, an umbrella so small it fits in a
// pocket — because it only ever opens halfway. The selling point IS
// the failure, and the close is deadpan: a company that has never
// kept anyone dry, asking investors for $100,000 anyway. Spoken to
// the panel, confident and a little desperate, exactly as the brief asks.
const PITCH =
  "Investors, meet the Pocket Umbrella: it folds small enough to fit in your pocket because it only opens halfway. I am seeking $100,000 for 10% of a company that has never kept anyone dry.";

// The gate only accepts 1..200 characters of real text, so refuse
// to write anything outside it instead of shipping an invalid entry.
const pitchLength = PITCH.length;
if (pitchLength > 200 || PITCH.trim() === "") {
  throw new Error(`pitch is ${pitchLength} characters; gate needs 1..200`);
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outputDir, { recursive: true });
// No trailing newline: the file must contain exactly the one
// sentence the judge reads, nothing more.
writeFileSync(join(outputDir, "entry.txt"), PITCH, "utf8");
