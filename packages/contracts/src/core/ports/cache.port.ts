/**
 * Cache port.
 * Caching. Lowers to artery.cache.
 */
import { Port } from "../bases/port.base";

export abstract class Cache extends Port {
  readonly name = "cache";
  abstract get<T>(key: string): Promise<T | null>;
  abstract set<T>(key: string, value: T, ttlSeconds?: number): Promise<void>;
  abstract delete(key: string): Promise<void>;
  abstract has(key: string): Promise<boolean>;
}
