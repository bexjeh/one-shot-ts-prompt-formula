import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "You are a senior TypeScript engineer. Build [APP] — [ONE-LINE GOAL] — in one pass. Stack: [STACK].",
  "Rules: strict mode on. No `any`, `as`, `@ts-ignore`, or `!`. Every function declares input and return types. Every failure returns a typed Result or throws a named error; never swallow it. No dead code, no TODOs.",
  "Ship [FEATURES], each working end to end.",
  "Prove it before you call it done: run `tsc --noEmit`, `eslint`, and the test suite — zero errors, zero warnings, all tests green. Write tests for [HAPPY PATH] and [EDGE CASES] first. Run the app once yourself and paste the commands and their output.",
  "If any check fails, fix it and re-run the whole loop. Never ship with a failing check.",
  "Reuse: fill the [BRACKETS] per project; keep every rule unchanged.",
];

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), lines.join("\n") + "\n", "utf8");
