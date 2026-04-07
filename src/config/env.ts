import "dotenv/config";
import { z } from "zod";

const envShcema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]),
  PORT: z.coerce.number().int().min(1).default(3333),
  DATABASE_URL: z.string().min(1),
  OPENAI_KEY: z.string().min(1),
  OPENAI_MODEL: z.string().min(1),
});

const parseEnv = envShcema.safeParse(process.env);

if (!parseEnv.success) {
  throw new Error('TA FALTANDO VARIÁVEIS DE AMBIENTE');
}

export const env = parseEnv.data;