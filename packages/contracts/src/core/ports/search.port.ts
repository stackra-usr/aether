/**
 * Search port.
 * Lowers to artery search.
 */
import { Port } from "../bases/port.base";

export interface SearchResult<T> {
  item: T;
  score: number;
}

export abstract class Search extends Port {
  readonly name = "search";
  abstract index<T>(id: string, item: T, text: string): Promise<void>;
  abstract query<T>(text: string): Promise<SearchResult<T>[]>;
  abstract remove(id: string): Promise<void>;
}
