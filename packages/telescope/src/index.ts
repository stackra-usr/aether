/**
 * Observability.
 * Lowers to artery.telescope.
 */

/** Telescope entry. */
export interface Entry {
  id: string;
  type: string;
  content: unknown;
  timestamp: number;
  tags: string[];
}

/** Entry filter. */
export interface EntryFilter {
  type?: string;
  tags?: string[];
  since?: number;
  until?: number;
}

/**
 * Record an entry.
 * Lowers to artery.telescope.record.
 */
export function record(type: string, content: unknown, tags?: string[]): void {
  throw new Error("Runtime: lowers to artery.telescope.record");
}

/**
 * Query entries.
 * Lowers to artery.telescope.query.
 */
export function query(filter: EntryFilter): Entry[] {
  throw new Error("Runtime: lowers to artery.telescope.query");
}

/**
 * Get stats.
 * Lowers to artery.telescope.stats.
 */
export function stats(): { entries: number; types: Record<string, number> } {
  throw new Error("Runtime: lowers to artery.telescope.stats");
}
