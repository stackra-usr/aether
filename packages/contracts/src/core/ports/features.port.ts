/**
 * Features port.
 * Lowers to artery.flags.
 */
import { Port } from "../bases/port.base";

export abstract class Features extends Port {
  readonly name = "features";
  abstract isEnabled(name: string): boolean;
  abstract enable(name: string): void;
  abstract disable(name: string): void;
}
