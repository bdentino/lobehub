import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const getServerDBConfig = () => {
  return createEnv({
    runtimeEnv: {
      DATABASE_DRIVER: process.env.DATABASE_DRIVER || 'neon',
      DATABASE_TEST_URL: process.env.DATABASE_TEST_URL,
      DATABASE_URL: attachPasswordFromFile(process.env.DATABASE_URL),

      KEY_VAULTS_SECRET: readKeyVaultSecretFromFile() ?? process.env.KEY_VAULTS_SECRET,

      REMOVE_GLOBAL_FILE: process.env.DISABLE_REMOVE_GLOBAL_FILE !== '0',
    },
    server: {
      DATABASE_DRIVER: z.enum(['neon', 'node']),
      DATABASE_TEST_URL: z.string().optional(),
      DATABASE_URL: z.string().optional(),

      KEY_VAULTS_SECRET: z.string().optional(),

      REMOVE_GLOBAL_FILE: z.boolean().optional(),
    },
  });
};

export const serverDBEnv = getServerDBConfig();

function readKeyVaultSecretFromFile(): string | undefined {
  const path = process.env.KEY_VAULTS_SECRET_FILE;
  if (!path || typeof window !== 'undefined') return undefined;
  return require('node:fs').readFileSync(path, 'utf8').trim();
}

function attachPasswordFromFile(connectionString: string | undefined) {
  if (!connectionString || !process.env.DATABASE_PASSWORD_FILE) return connectionString;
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
