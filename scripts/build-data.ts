


import fs from 'fs';
import path from 'path';
import csvParser from 'csv-parser';
import { z } from 'zod';
import { RocketSchema, DatasetSchema } from '../lib/schema';

const G0 = 9.80665; // Standard gravity in m/s²

const readCSV = (filePath: string): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    const results: any[] = [];
    fs.createReadStream(filePath)
      .pipe(csvParser())
      .on('data', (data) => results.push(data))
      .on('end', () => resolve(results))
      .on('error', (error) => reject(error));
  });
};

const validateRocket = (data: any) => {
  const result = RocketSchema.safeParse(data);
  return result;
};

const validateDataset = (data: any) => {
  const result = DatasetSchema.safeParse(data);
  return result;
};

const calculateVe = (isp: number) => {
  return isp * G0;
};

const processRockets = async () => {
  try {
    const rocketsData = await readCSV(path.join(__dirname, '../rocket_specs_2025-10-05-v1.csv'));

    const rockets = rocketsData.map((data) => {
      const validated = validateRocket(data);

      if (!validated.success) {
        console.warn(`Validation errors for ${data.Rocket}:`, validated.error);
        return null;
      }

      const rocket = validated.data;

      // Calculate Ve if missing
      if (!rocket.Ve_m_per_s && rocket.ISP_SL_s) {
        rocket.Ve_m_per_s = calculateVe(rocket.ISP_SL_s);
      }

      return rocket;
    }).filter(Boolean) as any[];

    const dataset = { rockets };
    const datasetValidation = validateDataset(dataset);

    if (!datasetValidation.success) {
      console.error('Dataset validation errors:', datasetValidation.error);
      process.exit(1);
    }

    // Write rockets.json
    fs.writeFileSync(
      path.join(__dirname, '../public/rockets.json'),
      JSON.stringify(dataset.rockets, null, 2)
    );

    // Write health.json
    fs.writeFileSync(
      path.join(__dirname, '../public/health.json'),
      JSON.stringify({ status: 'success', message: 'Data processing completed' }, null, 2)
    );

    console.log('Data processing completed successfully');
  } catch (error) {
    console.error('Error processing data:', error);

    // Write health.json with error
    fs.writeFileSync(
      path.join(__dirname, '../public/health.json'),
      JSON.stringify({ status: 'error', message: (error as Error).message }, null, 2)
    );

    process.exit(1);
  }
};

processRockets();


