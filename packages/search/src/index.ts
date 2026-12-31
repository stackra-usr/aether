/**
 * Full-text search.
 */

export interface SearchResult<T> {
  item: T;
  score: number;
}

export interface SearchIndex<T> {
  add(id: string, item: T, text: string): void;
  remove(id: string): void;
  search(query: string): SearchResult<T>[];
}

/**
 * Create a search index.
 */
export function createSearchIndex<T>(): SearchIndex<T> {
  const items = new Map<string, { item: T; text: string }>();

  return {
    add(id, item, text) {
      items.set(id, { item, text: text.toLowerCase() });
    },
    remove(id) {
      items.delete(id);
    },
    search(query) {
      const q = query.toLowerCase();
      return [...items.values()]
        .filter(({ text }) => text.includes(q))
        .map(({ item }) => ({ item, score: 1 }));
    },
  };
}
