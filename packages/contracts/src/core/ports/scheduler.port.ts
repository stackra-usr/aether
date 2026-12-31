/**
 * Scheduler port.
 * Lowers to artery.cron.
 */
import { Port } from "../bases/port.base";

export abstract class Scheduler extends Port {
  readonly name = "scheduler";
  abstract schedule(name: string, cron: string, handler: () => Promise<void>): void;
  abstract cancel(name: string): void;
}
