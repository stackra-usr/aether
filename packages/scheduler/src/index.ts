/**
 * Cron scheduler.
 */

export interface ScheduledTask {
  name: string;
  cron: string;
  handler: () => Promise<void>;
}

export interface Scheduler {
  schedule(name: string, cron: string, handler: () => Promise<void>): void;
  start(): void;
  stop(): void;
}

/**
 * Create a scheduler.
 */
export function createScheduler(): Scheduler {
  const tasks: ScheduledTask[] = [];
  let running = false;

  return {
    schedule(name, cron, handler) {
      tasks.push({ name, cron, handler });
    },
    start() { running = true; },
    stop() { running = false; },
  };
}

/** Default scheduler. */
export const scheduler = createScheduler();
