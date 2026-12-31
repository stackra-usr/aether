/**
 * Caching utilities.
 */

/** Cache entry. */
interface CacheEntry<T> {
  value: T;
  expiresAt: number | null;
}

/** Cache interface. */
export interface Cache {
  /** Get a value. */
  get<T>(key: string): T | undefined;
  /** Set a value. */
  set<T>(key: string, value: T, ttlSeconds?: number): void;
  /** Delete a value. */
  delete(key: string): void;
  /** Check if key exists. */
  has(key: string): boolean;
  /** Clear all entries. */
  clear(): void;
}

/**
 * Create an in-memory cache.
 * @returns Cache instance.
 */
export function createCache(): Cache {
  const store = new Map<string, CacheEntry<unknown>>();

  const isExpired = (entry: CacheEntry<unknown>) =>
    entry.expiresAt !== null && Date.now() > entry.expiresAt;

  return {
    get<T>(key: string): T | undefined {
      const entry = store.get(key);
      if (!entry || isExpired(entry)) {
        store.delete(key);
        return undefined;
      }
      return entry.value as T;
    },

    set<T>(key: string, value: T, ttlSeconds?: number) {
      store.set(key, {
        value,
        expiresAt: ttlSeconds ? Date.now() + ttlSeconds * 1000 : null,
      });
    },

    delete(key: string) { store.delete(key); },
    has(key: string) { return this.get(key) !== undefined; },
    clear() { store.clear(); },
  };
}

/** Default cache. */
export const cache = createCache();
