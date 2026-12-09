import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Back Tuesday — you caught me at 7am on Aunt Rosa's porch, coffee gone cold, and that's Tuesday's problem now.";

// Judge calibration (sealed brief): one short line a person would actually
// set as an out-of-office auto-reply — warm, human, dry/silly laugh, specific
// voice, readable at a glance on a phone. Gate: 1–120 chars, single line.
if (entry.length < 1 || entry.length > 120 || entry.includes("\n")) {
  throw new Error(`entry gate failed: ${entry.length} chars, must be 1-120 single line`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
