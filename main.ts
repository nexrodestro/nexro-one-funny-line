import { mkdirSync, writeFileSync } from "node:fs";

// One Funny Line — u-plucky-marten-98-one-funny-line-d685b47a
// Writes a single funny line to /output/entry.txt (gate: 1-200 chars, UTF-8).
// The line: an umbrella inverts in the wind, its owner carries it home like
// a bouquet, and a stranger congratulates them. Three beats, punch on the
// final clause. Fresh lane: zero hits for umbrella/bouquet/congratulated
// across all 40 visible entry titles at build time.

const PARTS = [
  "My umbrella inverted in the wind, so I carried it home like a bouquet.",
  "A stranger congratulated me.",
];
const LINE = PARTS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
