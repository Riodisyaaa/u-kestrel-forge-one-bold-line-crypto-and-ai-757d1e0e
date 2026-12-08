// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold, checkable 2027 prediction to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const prediction =
  "By the end of 2027, an autonomous AI agent will control a crypto wallet worth over $1 billion and execute its first billion-dollar trade with no human in the loop.";

// Deterministic: the same fixed line is written on every run.
const outPath = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(outPath, prediction + "\n", "utf8");
