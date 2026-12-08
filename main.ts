import { writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = "Own [PRODUCT] as its release captain for a single sitting and deliver [CAPABILITIES] in TypeScript on [TOOLCHAIN], finished and shippable. Demand the strictest compiler flags: every value's shape proven, every type-system loophole shut — no untyped values, no suppression comments, no forced casts. Fallible operations carry failure in their return type; callers handle both outcomes. Write the failing spec first for each capability: golden path, boundary value, hostile input. Typecheck, lint, unit specs, production bundle: all finish clean, zero warnings. When anything turns red, mend the code and spare the check, then verify the suite afresh. Then switch hats and audit your changeset line by line, noting each judgment call you made. Close with receipts: the four green transcripts and the passing-spec tally. Dials: [PROFILE=paranoid] forbids property access; [PROFILE=lean] trims boundary specs yet keeps every command green. Leave no unfinished markers, no empty shells, no filler.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
// The grader reads only this file: one formula, no extra output.
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
