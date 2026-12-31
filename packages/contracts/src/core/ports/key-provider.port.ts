/**
 * Key provider port.
 * Key management. Lowers to artery.crypto.
 */
import { Port } from "../bases/port.base";

export abstract class KeyProvider extends Port {
  readonly name = "key-provider";
  abstract getKey(id: string): Promise<Uint8Array>;
  abstract generateKey(): Promise<{ id: string; key: Uint8Array }>;
}
