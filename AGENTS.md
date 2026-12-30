# Agent instructions

This repo is a Manifest V3 browser extension built with Bun + TypeScript
(`app/`), backed by PocketBase. See `app/README.md` for local setup.

## House rules

- No AI attribution trailers in commit messages (`Co-Authored-By: Claude`,
  `Generated with Claude Code`, etc.). Write commits as if a person wrote
  them. Enforced by CI (`.github/workflows/commit-hygiene.yml`).
- Don't leave `console.log` in shipped code (`scripts/`, `pages/**/*.ts`).
  `console.error`/`console.warn` are fine. Enforced by CI
  (`.github/workflows/ci.yml`, biome `noConsole`).
- Checks that must pass before merge: `bunx tsc --noEmit`,
  `bun run build.ts`, `bunx biome lint .`, gitleaks secret scan.
- Run these from `app/` (the Bun project root), not the repo root.
