import { z } from 'zod';

export const RocketSchema = z.object({
  Company: z.string().min(1),
  Rocket: z.string().min(1),
  Status: z.string().optional().nullable(),
  Stages: z.coerce.number().int().optional().nullable(),
  Propellants: z.string().optional().nullable(),
  Engines: z.string().optional().nullable(),
  ISP_SL_s: z.coerce.number().optional().nullable(),
  v_e_SL_m_s: z.coerce.number().optional().nullable(),
  ISP_VAC_s: z.coerce.number().optional().nullable(),
  v_e_VAC_m_s: z.coerce.number().optional().nullable(),
  Liftoff_Mass_kg: z.coerce.number().optional().nullable(),
  Payload_LEO_kg: z.coerce.number().optional().nullable(),
  Payload_SSO_kg: z.coerce.number().optional().nullable(),
  Payload_GTO_kg: z.coerce.number().optional().nullable(),
  Reusability: z.string().optional().nullable(),
  Notes: z.string().optional().nullable(),
  Wiki: z.string().url().optional().nullable(),
  'Specs/Docs': z.string().url().optional().nullable(),
}).strict().passthrough();

export const DatasetSchema = z.array(RocketSchema);
