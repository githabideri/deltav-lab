# Repo Microagent — DeltaV Lab

## Purpose
Responsive reference and Δv calculators using data from `rocket_specs_2025-10-05-v1.csv`.

## Files to read
- /INSTRUCTIONS.md  (authoritative roadmap & acceptance criteria)
- /rocket_specs_2025-10-05-v1.csv  (single source dataset)

## Immediate tasks (keep each ≤100 LOC)
1) /lib/schema.ts — Define Zod `RocketSchema` & `DatasetSchema`.
2) /scripts/build-data.ts — CSV→JSON at build-time; compute v_e = Isp*g0 when missing; write /public/rockets.json and /public/health.json.
3) /app/explorer/page.tsx — Minimal Explorer grid rendering from rockets.json.

## Prompting rules
- Be concrete, location-specific, and ≤100 LOC.
- Always include target paths and symbol names.
- Break features into multiple tickets.
