/**
 * Auth-related header names and shared constants.
 * Kept in a separate file so client code can import these without pulling in
 * envs/auth.ts (which uses Node's fs for AUTH_SECRET_FILE / JWKS_KEY_FILE).
 */
export const LOBE_CHAT_AUTH_HEADER = 'X-lobe-chat-auth';
export const LOBE_CHAT_OIDC_AUTH_HEADER = 'Oidc-Auth';
export const OAUTH_AUTHORIZED = 'X-oauth-authorized';
export const SECRET_XOR_KEY = 'LobeHub · LobeHub';
