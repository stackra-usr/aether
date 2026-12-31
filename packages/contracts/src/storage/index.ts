/**
 * Storage contracts.
 * Lowers to artery.media.
 */

/** File. */
export interface File {
  key: string;
  size: number;
  contentType: string;
}

/** Storage interface. */
export interface Storage {
  put(key: string, data: Uint8Array, contentType?: string): Promise<void>;
  get(key: string): Promise<Uint8Array | null>;
  delete(key: string): Promise<void>;
  list(prefix?: string): Promise<File[]>;
}
