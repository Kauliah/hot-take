// Hot Take — make.fun bounty u-pucuys-hot-take-adf310bb
// One line, 1-199 characters: the most controversial but true take on
// AI coding agents. The program writes that line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const TAKE =
  "We replaced code review with prompt review and called it progress.";

// The gate only accepts 1-199 characters: fail loudly instead of
// handing the grader an invalid line.
if (TAKE.length < 1 || TAKE.length > 199 || !TAKE.trim()) {
  throw new Error(`hot take must be 1-199 characters, got ${TAKE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAKE, "utf8");
