import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const EnvSchema = z.object({
  PORT: z
    .string()
    .optional()
    .transform((v) => (v ? Number(v) : 3000))
    .pipe(z.number().int().min(0)),
  DB_HOST: z.string().optional().default('localhost'),
  NODE_ENV: z.enum(['development', 'production']).default('development'),
  DB_PORT: z
    .string()
    .optional()
    .transform((v) => (v ? Number(v) : 3306))
    .pipe(z.number().int().min(0)),
  DB_USER: z.string().optional().default('root'),
  DB_PASSWORD: z.string().optional().default(''),
  DB_NAME: z.string().optional().default('db_starting'),
});

const parsed = EnvSchema.safeParse(process.env);

if (!parsed.success) {
  throw new Error(`Invalid environment configuration: ${JSON.stringify(parsed.error.format())}`);
}

export const config = parsed.data;
