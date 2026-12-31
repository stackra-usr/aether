/**
 * Metrics port.
 * Metrics collection. Lowers to artery.telescope.
 */
import { Port } from "../bases/port.base";

export abstract class Metrics extends Port {
  readonly name = "metrics";
  abstract counter(name: string, value?: number, tags?: Record<string, string>): void;
  abstract gauge(name: string, value: number, tags?: Record<string, string>): void;
  abstract histogram(name: string, value: number, tags?: Record<string, string>): void;
}
