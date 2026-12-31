/**
 * Environment functions.
 */

/**
 * Get an environment variable.
 * @param key - Environment variable name.
 * @param fallback - Fallback value if not set.
 */
export function env(key: string, fallback?: string): string {
  return process.env[key] ?? fallback ?? "";
}

/**
 * Get an environment variable as a number.
 * @param key - Environment variable name.
 * @param fallback - Fallback value if not set.
 */
export function envNumber(key: string, fallback?: number): number {
  const value = process.env[key];
  if (!value) return fallback ?? 0;
  const num = Number(value);
  return Number.isNaN(num) ? (fallback ?? 0) : num;
}

/**
 * Get an environment variable as a boolean.
 * @param key - Environment variable name.
 * @param fallback - Fallback value if not set.
 */
export function envBool(key: string, fallback?: boolean): boolean {
  const value = process.env[key];
  if (value === undefined) return fallback ?? false;
  return value === "true" || value === "1" || value === "yes";
}

/**
 * Get a secret. Throws if not set in production.
 * @param key - Environment variable name.
 * @param fallback - Fallback value (only used in non-production).
 */
export function secret(key: string, fallback?: string): string {
  const value = process.env[key];
  if (!value) {
    if (process.env.NODE_ENV === "production" || process.env.APP_ENV === "production") {
      throw new Error(`Missing required secret: ${key}`);
    }
    return fallback ?? "";
  }
  return value;
}

/**
 * Get a required environment variable. Throws if not set.
 * @param key - Environment variable name.
 */
export function envRequired(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}
