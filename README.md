# One-Shot TypeScript Prompt Formula

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![Entry](https://img.shields.io/badge/entry-TypeScript_prompt_formula-3178c6)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![License: MIT](https://img.shields.io/github/license/bexjeh/one-shot-ts-prompt-formula)](https://make.fun)

A reusable prompt formula a developer pastes to an AI coding agent to ship a clean,
zero-bug TypeScript app in one shot. It sets the agent's role, names strict typing with
no escape hatches, explicit error handling, tests, and a clean build + lint gate as
non-negotiable, and ends with a verification loop: the agent must show passing checks
and a run log before calling the app shipped. Placeholders in `[BRACKETS]` adapt it to
any project.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

This writes the formula to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or `./entry.txt` when
the variable is unset). The output is deterministic: 758 characters, 764 bytes,
valid UTF-8, inside the 1–1000 character gate.

## Entry

`main.ts` (dependency-free, Node 22 type-stripping, stdlib only) writes the formula
to `entry.txt`. No build step, no network, no secrets.

## License

MIT — see [LICENSE](LICENSE).
