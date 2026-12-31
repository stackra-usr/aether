/**
 * Mobile host renderer.
 * Renders schema trees on iOS and Android.
 */
import type { IRSchema } from "@aether/ir";

/** Mobile options. */
export interface MobileOptions {
  /** Screen orientation. */
  orientation: "portrait" | "landscape";
}

/**
 * Render a schema tree.
 * @param schema - Schema IR node.
 */
export function render(schema: IRSchema): void {
  console.log(`Rendering schema: ${schema.schemaType}`);
}

/**
 * Start the mobile host.
 * @param options - Mobile options.
 */
export function start(options: MobileOptions): void {
  console.log(`Mobile host started (${options.orientation})`);
}
