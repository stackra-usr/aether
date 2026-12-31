/**
 * Event system.
 */

/** Event handler type. */
export type EventHandler<T = unknown> = (payload: T) => void | Promise<void>;

/** Event bus interface. */
export interface EventBus {
  /** Subscribe to an event. */
  on<T>(event: string, handler: EventHandler<T>): () => void;
  /** Emit an event. */
  emit<T>(event: string, payload: T): Promise<void>;
  /** Remove all handlers for an event. */
  off(event: string): void;
}

/**
 * Create an event bus.
 * @returns Event bus instance.
 */
export function createEventBus(): EventBus {
  const handlers = new Map<string, Set<EventHandler>>();

  return {
    on<T>(event: string, handler: EventHandler<T>) {
      if (!handlers.has(event)) handlers.set(event, new Set());
      handlers.get(event)!.add(handler as EventHandler);
      return () => handlers.get(event)?.delete(handler as EventHandler);
    },

    async emit<T>(event: string, payload: T) {
      const eventHandlers = handlers.get(event);
      if (!eventHandlers) return;
      await Promise.all([...eventHandlers].map((h) => h(payload)));
    },

    off(event: string) {
      handlers.delete(event);
    },
  };
}

/** Default event bus. */
export const events = createEventBus();
