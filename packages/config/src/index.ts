/**
 * Configuration loading.
 */
import { env, envBool } from "@aether/env";

/**
 * App config shape.
 */
export interface AppConfig {
  name: string;
  version: string;
  env: string;
  debug: boolean;
  locale: string;
  timezone: string;
}

/**
 * Load app config from environment.
 * @returns App configuration.
 */
export function loadAppConfig(): AppConfig {
  return {
    name: env("APP_NAME", "aether"),
    version: env("APP_VERSION", "0.0.1"),
    env: env("APP_ENV", "development"),
    debug: envBool("APP_DEBUG", false),
    locale: env("APP_LOCALE", "en"),
    timezone: env("APP_TIMEZONE", "UTC"),
  };
}

/**
 * Check if running in production.
 * @returns True if production.
 */
export function isProduction(): boolean {
  return env("APP_ENV") === "production";
}

/**
 * Check if running in development.
 * @returns True if development.
 */
export function isDevelopment(): boolean {
  return env("APP_ENV", "development") === "development";
}
