import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Back Tuesday — you caught me at 7am on Aunt Rosa's porch, coffee gone cold, and I'm in no hurry to fix either.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
