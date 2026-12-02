// Where the GPS Finally Gives Up — one line, spoken by the GPS itself.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Fine. You’re in a lake. Select “ferry” so I can be right.";

// Gate guard: the sealed scorer only accepts 1–200 characters of non-whitespace.
// Fail loudly instead of writing an entry that could never be judged.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-200 character gate (got ${LINE.length} chars)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
