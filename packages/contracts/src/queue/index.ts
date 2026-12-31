/**
 * Queue contracts.
 * Lowers to artery.queue.
 */

/** Job. */
export interface Job<T = unknown> {
  id: string;
  name: string;
  payload: T;
  attempts: number;
}

/** Job handler. */
export type JobHandler<T> = (job: Job<T>) => Promise<void>;

/** Queue interface. */
export interface Queue {
  add<T>(name: string, payload: T): Promise<string>;
  process<T>(name: string, handler: JobHandler<T>): void;
}
