import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, at most 200 characters: a funny, believable delay excuse.
const line =
  "We delayed the game again because the final boss kept crashing every time our lead designer looked at him, and frankly, so would you.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
