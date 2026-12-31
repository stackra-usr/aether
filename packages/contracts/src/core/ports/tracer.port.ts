/**
 * Tracer port.
 * Distributed tracing. Lowers to artery.telescope.
 */
import { Port } from "../bases/port.base";

export interface Span {
  name: string;
  start(): void;
  end(): void;
  setAttribute(key: string, value: string | number | boolean): void;
}

export abstract class Tracer extends Port {
  readonly name = "tracer";
  abstract startSpan(name: string): Span;
}
