

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Papa from 'papaparse';

// Get the directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths
const inputFile = path.join(__dirname, '..', 'rocket_specs_2025-10-05-v1.csv');
const outputFile = path.join(__dirname, '..', 'public', 'rockets.json');
const healthFile = path.join(__dirname, '..', 'public', 'health.json');

// Constants
const G0 = 9.80665; // Standard gravity in m/s²
const numericFields = [
  "Stages",
  "ISP_SL_s",
  "v_e_SL_m_s",
  "ISP_VAC_s",
  "v_e_VAC_s",
  "Liftoff_Mass_kg",
  "Payload_LEO_kg",
  "Payload_SSO_kg",
  "Payload_GTO_kg"
];

// Read CSV file
const csvData = fs.readFileSync(inputFile, 'utf-8');

// Parse CSV
const parseConfig = {
  header: true,
  skipEmptyLines: true,
  dynamicTyping: false
};

const parsedData = Papa.parse(csvData, parseConfig);

// Process data
const rockets = [];
let seeded = false;

if (parsedData.data.length === 0) {
  // Synthesize sample data
  seeded = true;
  rockets.push({
    "Rocket": "Falcon 9",
    "Company": "SpaceX",
    "Status": "Operational",
    "Stages": 2,
    "ISP_SL_s": 282,
    "ISP_VAC_s": 311,
    "Liftoff_Mass_kg": 549050,
    "Payload_LEO_kg": 22800,
    "Payload_SSO_kg": 8300,
    "Payload_GTO_kg": 5500,
    "Wiki": "https://en.wikipedia.org/wiki/Falcon_9"
  });
  rockets.push({
    "Rocket": "Falcon Heavy",
    "Company": "SpaceX",
    "Status": "Operational",
    "Stages": 3,
    "ISP_SL_s": 282,
    "ISP_VAC_s": 311,
    "Liftoff_Mass_kg": 1420788,
    "Payload_LEO_kg": 63800,
    "Payload_SSO_kg": 26700,
    "Payload_GTO_kg": 16800,
    "Wiki": "https://en.wikipedia.org/wiki/Falcon_Heavy"
  });
  rockets.push({
    "Rocket": "New Glenn",
    "Company": "Blue Origin",
    "Status": "In Development",
    "Stages": 3,
    "ISP_SL_s": 310,
    "ISP_VAC_s": 380,
    "Liftoff_Mass_kg": 7600000,
    "Payload_LEO_kg": 45000,
    "Payload_SSO_kg": 13000,
    "Payload_GTO_kg": 7000,
    "Wiki": "https://en.wikipedia.org/wiki/New_Glenn"
  });
} else {
  // Process real data
  parsedData.data.forEach(row => {
    if (row.Rocket && row.Company) {
      numericFields.forEach(field => {
        if (row[field] !== undefined) {
          // Coerce to number if present
          row[field] = parseFloat(row[field]);
        }
      });

      // Calculate v_e if missing but ISP present
      if (!row.v_e_SL_m_s && row.ISP_SL_s) {
        row.v_e_SL_m_s = Math.round(row.ISP_SL_s * G0 * 10) / 10;
      }
      if (!row.v_e_VAC_m_s && row.ISP_VAC_s) {
        row.v_e_VAC_m_s = Math.round(row.ISP_VAC_s * G0 * 10) / 10;
      }

      // Remove NaN values
      numericFields.forEach(field => {
        if (isNaN(row[field])) {
          row[field] = null;
        }
      });

      rockets.push(row);
    }
  });
}

// Write output files
fs.writeFileSync(outputFile, JSON.stringify(rockets, null, 2), 'utf-8');

const healthData = {
  dataVersion: "2025-10-05-v1",
  buildTimestamp: new Date().toISOString(),
  count: rockets.length,
  seeded: seeded
};

fs.writeFileSync(healthFile, JSON.stringify(healthData, null, 2), 'utf-8');

console.log(`Data build completed. Wrote ${rockets.length} rockets to ${outputFile}`);

