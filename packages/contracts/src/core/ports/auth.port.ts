/**
 * Auth port.
 * Authentication. Lowers to artery.login.
 */
import { Port } from "../bases/port.base";

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Session {
  id: string;
  userId: string;
  token: string;
  expiresAt: number;
}

export abstract class Auth extends Port {
  readonly name = "auth";
  abstract login(email: string, password: string): Promise<Session>;
  abstract logout(token: string): Promise<void>;
  abstract user(token: string): Promise<User | null>;
}
