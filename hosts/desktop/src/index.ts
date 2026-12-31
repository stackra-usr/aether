/**
 * Desktop host renderer.
 * Renders schema trees in a native window.
 */
import type { IRSchema } from "@aether/ir";

/** Window options. */
export interface WindowOptions {
  /** Window title. */
  title: string;
  /** Window width. */
  width: number;
  /** Window height. */
  height: number;
}

/**
 * Create a desktop window.
 * @param options - Window options.
 */
export function createWindow(options: WindowOptions): void {
  console.log(`Creating window: ${options.title} (${options.width}x${options.height})`);
}

/**
 * Render a schema tree.
 * @param schema - Schema IR node.
 */
export function render(schema: IRSchema): void {
  console.log(`Rendering schema: ${schema.schemaType}`);
}

/**
 * Start the desktop host.
 * @param options - Window options.
 */
export function start(options: WindowOptions): void {
  createWindow(options);
  console.log("Desktop host started");
}
