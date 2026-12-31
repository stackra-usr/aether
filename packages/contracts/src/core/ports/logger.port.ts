/**
 * Logger port.
 * Logging. Lowers to artery.diagnostics.
 */
import { Port } from "../bases/port.base";

export type LogLevel = "debug" | "info" | "warn" | "error";

export abstract class Logger extends Port {
  readonly name = "logger";
  abstract debug(message: string, data?: unknown): void;
  abstract info(message: string, data?: unknown): void;
  abstract warn(message: string, data?: unknown): void;
  abstract error(message: string, data?: unknown): void;
}
