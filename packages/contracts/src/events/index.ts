/**
 * Events contracts.
 * Lowers to artery events.
 */

/** Event handler. */
export type EventHandler<T = unknown> = (payload: T) => void | Promise<void>;

/** Events interface. */
export interface Events {
  on<T>(event: string, handler: EventHandler<T>): () => void;
  emit<T>(event: string, payload: T): Promise<void>;
  off(event: string): void;
}
