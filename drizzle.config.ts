import * as dotenv from 'dotenv';
import type { Config } from 'drizzle-kit';

// Read the .env file if it exists, or a file specified by the

// dotenv_config_path parameter that's passed to Node.js

dotenv.config();

let connectionString = attachPasswordFromFile(process.env.DATABASE_URL!);

export default {
  dbCredentials: {
    url: connectionString,
  },
  dialect: 'postgresql',
  out: './packages/database/migrations',

  schema: './packages/database/src/schemas',
  strict: true,
} satisfies Config;

function attachPasswordFromFile(connectionString: string): string {
  const password = readPasswordFromFile();
  if (!password) return connectionString;
  const url = new URL(connectionString);
  url.password = password;
  return url.toString();
}

function readPasswordFromFile(): string | undefined {
  const path = process.env.DATABASE_PASSWORD_FILE;
  if (!path || typeof window !== 'undefined') return undefined;
  return require('node:fs').readFileSync(path, 'utf8').trim();
}
