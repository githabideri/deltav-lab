import fs from 'node:fs';
import path from 'node:path';
import Papa from 'papaparse';
import { DatasetSchema } from '../lib/schema.js';

const g0 = 9.80665;

const repoRoot = process.cwd();
const csvPath = path.join(repoRoot, 'rocket_specs_2025-10-05-v1.csv');
const publicDir = path.join(repoRoot, 'public');
const outJsonPath = path.join(publicDir, 'rockets.json');
const healthPath = path.join(publicDir, 'health.json');

if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });

const csv = fs.readFileSync(csvPath, 'utf8');
const parsed = Papa.parse(csv, { header: true, skipEmptyLines: true });

if (parsed.errors.length) {
  console.warn('CSV parse warnings:', parsed.errors.slice(0, 3));
}

// Coerce values and compute v_e when ISP present
const rows = (parsed.data as any[]).map((row) => {
  const coerceNum = (v: any) => {
    if (v === null || v === undefined || v === '') return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  };
  const out: any = { ...row };

  // Columns to coerce
  [
    'Stages','ISP_SL_s','v_e_SL_m_s','ISP_VAC_s','v_e_VAC_m_s',
    'Liftoff_Mass_kg','Payload_LEO_kg','Payload_SSO_kg','Payload_GTO_kg'
  ].forEach((k) => { if (k in out) out[k] = coerceNum(out[k]); });

  // Compute missing exhaust velocities
  if ((out['ISP_SL_s'] ?? null) !== null && (out['v_e_SL_m_s'] ?? null) === null) {
    out['v_e_SL_m_s'] = Number((out['ISP_SL_s'] * g0).toFixed(1));
  }
  if ((out['ISP_VAC_s'] ?? null) !== null && (out['v_e_VAC_m_s'] ?? null) === null) {
    out['v_e_VAC_m_s'] = Number((out['ISP_VAC_s'] * g0).toFixed(1));
  }
  return out;
});

// Validate with Zod (non-fatal: filter invalid but print)
const result = DatasetSchema.safeParse(rows);
let data = rows;
if (!result.success) {
  console.error('Validation failed for some rows; filtering to valid ones.');
  const issues = result.error.issues.slice(0, 5);
  console.error(JSON.stringify(issues, null, 2));
  // Try per-row validation to keep valid rows
  data = rows.filter((r) => DatasetSchema.element.safeParse(r).success);
}

// Write JSON
fs.writeFileSync(outJsonPath, JSON.stringify(data, null, 2));
// Health metadata
const versionMatch = /-v(\d+)/.exec(path.basename(csvPath));
const dataVersion = versionMatch ? `v${versionMatch[1]}` : 'v0';
const health = {
  dataVersion,
  buildTimestamp: new Date().toISOString(),
  count: data.length
};
fs.writeFileSync(healthPath, JSON.stringify(health, null, 2));

console.log(`Wrote ${data.length} rows to public/rockets.json`);
