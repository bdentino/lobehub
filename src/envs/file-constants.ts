/**
 * Client-safe file/S3 env helpers.
 * Kept separate so client code (e.g. upload service) can get S3 path without
 * pulling in envs/file.ts (which uses Node's fs for S3_SECRET_ACCESS_KEY_FILE).
 */
const DEFAULT_S3_FILE_PATH = 'files';

export const DEFAULT_S3_FILE_PATH_CONST = DEFAULT_S3_FILE_PATH;

/** S3 file path for client (uses NEXT_PUBLIC_ so it's safe in the browser). */
export function getS3FilePath(): string {
  return process.env.NEXT_PUBLIC_S3_FILE_PATH || DEFAULT_S3_FILE_PATH;
}
