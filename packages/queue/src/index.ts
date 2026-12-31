/**
 * Job queue.
 */

export interface Job<T = unknown> {
  id: string;
  name: string;
  payload: T;
  attempts: number;
}

export type JobHandler<T> = (job: Job<T>) => Promise<void>;

export interface Queue {
  add<T>(name: string, payload: T): string;
  process<T>(name: string, handler: JobHandler<T>): void;
  start(): void;
  stop(): void;
}

/**
 * Create a job queue.
 */
export function createQueue(): Queue {
  const jobs: Job[] = [];
  const handlers = new Map<string, JobHandler<unknown>>();
  let running = false;

  return {
    add<T>(name: string, payload: T): string {
      const id = Math.random().toString(36).slice(2, 10);
      jobs.push({ id, name, payload, attempts: 0 });
      return id;
    },
    process<T>(name: string, handler: JobHandler<T>) {
      handlers.set(name, handler as JobHandler<unknown>);
    },
    start() { running = true; },
    stop() { running = false; },
  };
}

/** Default queue. */
export const queue = createQueue();
