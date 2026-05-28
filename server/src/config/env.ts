import dotenv from "dotenv";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { z } from "zod";

const localEnvPath = resolve(process.cwd(), ".env");
const rootEnvPath = resolve(process.cwd(), "..", ".env");

if (existsSync(localEnvPath)) {
  dotenv.config({ path: localEnvPath });
}

if (existsSync(rootEnvPath)) {
  dotenv.config({ path: rootEnvPath, override: false });
}

const envSchema = z.object({
  MONGODB_URI: z.string().min(1),
  JWT_SECRET: z.string().min(1),
  JWT_EXPIRES_IN: z.string().default("7d"),
  CLIENT_URL: z.string().default("http://localhost:5173"),
  API_PORT: z.string().default("5000"),
  EMAIL_HOST: z.string().optional().default(""),
  EMAIL_PORT: z.string().optional().default("587"),
  EMAIL_USER: z.string().optional().default(""),
  EMAIL_PASS: z.string().optional().default(""),
  AI_API_KEY: z.string().optional().default(""),
});

export const env = envSchema.parse(process.env);