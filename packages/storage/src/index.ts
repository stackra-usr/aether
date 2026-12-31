/**
 * File storage.
 */

export interface StorageFile {
  key: string;
  size: number;
  contentType: string;
}

export interface Storage {
  put(key: string, data: Uint8Array, contentType?: string): Promise<void>;
  get(key: string): Promise<Uint8Array | null>;
  delete(key: string): Promise<void>;
  list(prefix?: string): Promise<StorageFile[]>;
}

/**
 * Create an in-memory storage.
 */
export function createStorage(): Storage {
  const files = new Map<string, { data: Uint8Array; contentType: string }>();

  return {
    async put(key, data, contentType = "application/octet-stream") {
      files.set(key, { data, contentType });
    },
    async get(key) {
      return files.get(key)?.data ?? null;
    },
    async delete(key) {
      files.delete(key);
    },
    async list(prefix = "") {
      return [...files.entries()]
        .filter(([k]) => k.startsWith(prefix))
        .map(([key, { data, contentType }]) => ({ key, size: data.length, contentType }));
    },
  };
}

/** Default storage. */
export const storage = createStorage();
