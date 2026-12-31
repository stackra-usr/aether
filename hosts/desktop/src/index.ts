/**
 * Desktop host renderer.
 * Renders schema trees in a native window.
 */
import type { SchemaNode } from "@aether/core";
import { renderToHtml } from "@aether/host-web";

export interface WindowOptions {
  title: string;
  width: number;
  height: number;
}

/**
 * Create a desktop window.
 */
export function createWindow(options: WindowOptions): void {
  console.log(`Window: ${options.title} (${options.width}x${options.height})`);
}

/**
 * Render a schema tree.
 */
export function render(schema: SchemaNode): string {
  return renderToHtml(schema);
}

/**
 * Start the desktop host.
 */
export function start(options: WindowOptions): void {
  createWindow(options);
  console.log("Desktop host started");
}
