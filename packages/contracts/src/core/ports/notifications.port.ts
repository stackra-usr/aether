/**
 * Notifications port.
 * Lowers to artery.notify.
 */
import { Port } from "../bases/port.base";

export interface Notification {
  id: string;
  title: string;
  body: string;
  read: boolean;
}

export abstract class Notifications extends Port {
  readonly name = "notifications";
  abstract send(userId: string, title: string, body: string): Promise<string>;
  abstract list(userId: string): Promise<Notification[]>;
  abstract markRead(id: string): Promise<void>;
}
