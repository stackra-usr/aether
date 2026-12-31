/**
 * Health indicator port.
 * Health checks. Lowers to artery health.
 */
import { Port } from "../bases/port.base";

export type HealthStatus = "up" | "down" | "degraded";

export interface HealthReport {
  status: HealthStatus;
  details?: Record<string, unknown>;
}

export abstract class HealthIndicator extends Port {
  readonly name = "health";
  abstract check(): Promise<HealthReport>;
}
