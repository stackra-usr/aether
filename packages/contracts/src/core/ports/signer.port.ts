/**
 * Signer port.
 * Cryptographic signing. Lowers to artery.crypto.
 */
import { Port } from "../bases/port.base";

export abstract class Signer extends Port {
  readonly name = "signer";
  abstract sign(data: Uint8Array): Promise<Uint8Array>;
  abstract verify(data: Uint8Array, signature: Uint8Array): Promise<boolean>;
}
