/**
 * Environment variable access.
 */

/**
 * Get an environment variable.
 * @param key - Variable name.
 * @param fallback - Default value if not set.
 * @returns Variable value or fallback.
 */
export function env(key: string, fallback?: string): string {
  return process.env[key] ?? fallback ?? "";
}

/**
 * Get an environment variable as a number.
 * @param key - Variable name.
 * @param fallback - Default value if not set.
 * @returns Variable value as number.
 */
export function envNumber(key: string, fallback?: number): number {
  const value = process.env[key];
  return value ? Number(value) : (fallback ?? 0);
}

/**
 * Get an environment variable as a boolean.
 * @param key - Variable name.
 * @param fallback - Default value if not set.
 * @returns Variable value as boolean.
 */
export function envBool(key: string, fallback?: boolean): boolean {
  const value = process.env[key];
  if (value === undefined) return fallback ?? false;
  return value === "true" || value === "1";
}

/**
 * Get a secret from the environment.
 * Throws if not set.
 * @param key - Secret name.
 * @returns Secret value.
 */
export function secret(key: string): string {
  const value = process.env[key];
  if (!value) throw new Error(`Secret ${key} is not set`);
  return value;
}
