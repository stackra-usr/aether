/**
 * Storage port.
 * File storage. Lowers to artery.media.
 */
import { Port } from "../bases/port.base";

export interface StorageFile {
  key: string;
  size: number;
  contentType: string;
}

export abstract class Storage extends Port {
  readonly name = "storage";
  abstract put(key: string, data: Uint8Array, contentType?: string): Promise<void>;
  abstract get(key: string): Promise<Uint8Array | null>;
  abstract delete(key: string): Promise<void>;
  abstract list(prefix?: string): Promise<StorageFile[]>;
}
