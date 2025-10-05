# AGENTS.md

## Setup
- Install deps: `pnpm install` (or `npm i`)
- Build data: `pnpm build:data` (runs /scripts/build-data.ts)
- Dev server: `pnpm dev`

## Project map
- See /INSTRUCTIONS.md for milestones & acceptance criteria.
- Source dataset: /rocket_specs_2025-10-05-v1.csv
- Build artifacts: /public/rockets.json, /public/health.json

## Coding standards
- TypeScript, Next.js App Router, Tailwind, Zod.
- ≤100 LOC per change request for agents; location‑specific prompts.

## First tickets
1) /lib/schema.ts → Zod schemas.
2) /scripts/build-data.ts → CSV→JSON (+ health.json) transform.
3) /app/explorer/page.tsx → Explorer grid (MVP).
