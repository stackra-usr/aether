/**
 * Clock port.
 * Provides time. Lowers to artery clock.
 */
import { Port } from "../bases/port.base";

export abstract class Clock extends Port {
  readonly name = "clock";
  abstract now(): Date;
  abstract nowMs(): number;
}
