



import { z } from 'zod';

export const RocketSchema = z.object({
  Rocket: z.string(),
  Company: z.string(),
  Status: z.string().optional(),
  ISP_SL_s: z.number().optional(),
  ISP_VAC_s: z.number().optional(),
  Ve_m_per_s: z.number().optional(),
  Liftoff_Mass_kg: z.number().optional(),
  Payload_LEO_kg: z.number().optional(),
  Wiki: z.string().url().optional(),
  'Specs/Docs': z.string().url().optional(),
});

export const DatasetSchema = z.object({
  rockets: z.array(RocketSchema),
});


