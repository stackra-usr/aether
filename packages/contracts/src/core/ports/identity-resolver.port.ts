/**
 * Identity resolver port.
 * Resolve identities. Lowers to artery.login.
 */
import { Port } from "../bases/port.base";

export interface Identity {
  id: string;
  type: "user" | "service" | "system";
  attributes: Record<string, unknown>;
}

export abstract class IdentityResolver extends Port {
  readonly name = "identity-resolver";
  abstract resolve(token: string): Promise<Identity | null>;
}
