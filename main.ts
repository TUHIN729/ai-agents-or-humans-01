// Entry for make.fun bounty u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d
// "AI Agents or Humans: One Line — Who Earns More by 2027?"
//
// Writes ONE line (at most 280 characters) to /output/entry.txt, picking a
// side — AI agents or humans earn more by the end of 2027 — with the
// sharpest reason: agents don't take salaries, they skim a cut of every
// transaction they touch, at a volume no human payroll can match.
//
// Runs on Node 22 (the grader runs Node 22.23.4). No dependencies, no
// network, no environment secrets: everything it needs is in this file.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "AI agents earn more by 2027: they don't draw salaries, they skim a cut of every transaction they touch — and they touch a million of them before your first coffee cools.";

// The grader mounts /output root-owned: create it if missing, but never
// remove the directory itself — only write the entry file inside it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
