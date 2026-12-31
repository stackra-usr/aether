/**
 * Telescope contracts.
 * Lowers to artery.telescope.
 */

/** Entry. */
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

/** Stats. */
export interface Stats {
  entries: number;
  types: Record<string, number>;
}

/** Telescope interface. */
export interface Telescope {
  record(type: string, content: unknown, tags?: string[]): void;
  query(filter: EntryFilter): Entry[];
  stats(): Stats;
}
