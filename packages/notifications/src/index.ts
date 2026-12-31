/**
 * Notifications.
 */

export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  read: boolean;
  createdAt: number;
}

export interface Notifications {
  send(userId: string, title: string, body: string): string;
  list(userId: string): Notification[];
  markRead(id: string): void;
}

/**
 * Create a notifications instance.
 */
export function createNotifications(): Notifications {
  const items: Notification[] = [];

  return {
    send(userId, title, body) {
      const id = Math.random().toString(36).slice(2, 10);
      items.push({ id, userId, title, body, read: false, createdAt: Date.now() });
      return id;
    },
    list(userId) {
      return items.filter((n) => n.userId === userId);
    },
    markRead(id) {
      const n = items.find((n) => n.id === id);
      if (n) n.read = true;
    },
  };
}

/** Default notifications. */
export const notifications = createNotifications();
