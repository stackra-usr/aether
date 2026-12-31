/**
 * Events port.
 * Lowers to artery events.
 */
import { Port } from "../bases/port.base";

export type EventHandler<T = unknown> = (payload: T) => void | Promise<void>;

export abstract class Events extends Port {
  readonly name = "events";
  abstract on<T>(event: string, handler: EventHandler<T>): () => void;
  abstract emit<T>(event: string, payload: T): Promise<void>;
}
