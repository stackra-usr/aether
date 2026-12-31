/**
 * User settings.
 */

export interface Settings {
  get<T>(userId: string, key: string): T | undefined;
  set<T>(userId: string, key: string, value: T): void;
  all(userId: string): Record<string, unknown>;
}

/**
 * Create a settings instance.
 */
export function createSettings(): Settings {
  const store = new Map<string, Record<string, unknown>>();

  return {
    get<T>(userId: string, key: string): T | undefined {
      return store.get(userId)?.[key] as T | undefined;
    },
    set<T>(userId: string, key: string, value: T) {
      const user = store.get(userId) ?? {};
      user[key] = value;
      store.set(userId, user);
    },
    all(userId: string) {
      return store.get(userId) ?? {};
    },
  };
}

/** Default settings. */
export const settings = createSettings();
