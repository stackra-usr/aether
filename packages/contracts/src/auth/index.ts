/**
 * Auth contracts.
 * Lowers to artery.login.
 */

/** User. */
export interface User {
  id: string;
  email: string;
  name: string;
}

/** Session. */
export interface Session {
  id: string;
  userId: string;
  token: string;
  expiresAt: number;
}

/** Auth interface. */
export interface Auth {
  login(email: string, password: string): Promise<Session>;
  logout(token: string): Promise<void>;
  user(token: string): Promise<User | null>;
  register(email: string, password: string, name: string): Promise<User>;
}
