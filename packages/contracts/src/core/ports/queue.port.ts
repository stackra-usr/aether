/**
 * Queue port.
 * Job queue. Lowers to artery.queue.
 */
import { Port } from "../bases/port.base";

export interface Job<T = unknown> {
  id: string;
  name: string;
  payload: T;
}

export abstract class Queue extends Port {
  readonly name = "queue";
  abstract add<T>(name: string, payload: T): Promise<string>;
  abstract process<T>(name: string, handler: (job: Job<T>) => Promise<void>): void;
}
