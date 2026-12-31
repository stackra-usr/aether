/**
 * Logging utilities.
 */

/** Log levels. */
export type LogLevel = "debug" | "info" | "warn" | "error";

/** Logger interface. */
export interface Logger {
  debug(message: string, data?: unknown): void;
  info(message: string, data?: unknown): void;
  warn(message: string, data?: unknown): void;
  error(message: string, data?: unknown): void;
}

/**
 * Create a console logger.
 * @param level - Minimum log level.
 * @returns Logger instance.
 */
export function createLogger(level: LogLevel = "info"): Logger {
  const levels: LogLevel[] = ["debug", "info", "warn", "error"];
  const minIndex = levels.indexOf(level);

  const log = (lvl: LogLevel, message: string, data?: unknown) => {
    if (levels.indexOf(lvl) >= minIndex) {
      const prefix = `[${lvl.toUpperCase()}]`;
      data !== undefined ? console.log(prefix, message, data) : console.log(prefix, message);
    }
  };

  return {
    debug: (m, d) => log("debug", m, d),
    info: (m, d) => log("info", m, d),
    warn: (m, d) => log("warn", m, d),
    error: (m, d) => log("error", m, d),
  };
}

/** Default logger. */
export const logger = createLogger("info");
