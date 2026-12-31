/**
 * Schema primitive builders.
 */
import type { SchemaNode } from "@aether/contracts";

/** Column layout. */
export function column(...children: SchemaNode[]): SchemaNode {
  return { type: "column", children };
}

/** Row layout. */
export function row(...children: SchemaNode[]): SchemaNode {
  return { type: "row", children };
}

/** Grid layout. */
export function grid(columns: number, ...children: SchemaNode[]): SchemaNode {
  return { type: "grid", props: { columns }, children };
}

/** Section. */
export function section(...children: SchemaNode[]): SchemaNode {
  return { type: "section", children };
}

/** Text. */
export function text(value: string): SchemaNode {
  return { type: "text", props: { value } };
}

/** Heading. */
export function heading(value: string, level: 1 | 2 | 3 = 1): SchemaNode {
  return { type: "heading", props: { value, level } };
}

/** Text input. */
export function textInput(name: string, label: string, value?: string): SchemaNode {
  return { type: "text-input", props: { name, label, value } };
}

/** Number input. */
export function numberInput(name: string, label: string, value?: number): SchemaNode {
  return { type: "number-input", props: { name, label, value } };
}

/** Textarea. */
export function textarea(name: string, label: string, value?: string): SchemaNode {
  return { type: "textarea", props: { name, label, value } };
}

/** Select. */
export function select(name: string, label: string, options: { value: string; label: string }[]): SchemaNode {
  return { type: "select", props: { name, label, options } };
}

/** Button. */
export function button(label: string, action?: string, variant?: "primary" | "secondary" | "danger"): SchemaNode {
  return { type: "button", props: { label, action, variant } };
}

/** Badge. */
export function badge(value: string, variant?: "success" | "warning" | "error" | "info"): SchemaNode {
  return { type: "badge", props: { value, variant } };
}

/** Image. */
export function image(src: string, alt?: string): SchemaNode {
  return { type: "image", props: { src, alt } };
}

/** List. */
export function list(items: { id: string; primary: string; secondary?: string }[]): SchemaNode {
  return { type: "list", props: { items } };
}

/** Table. */
export function table(columns: { key: string; label: string }[], rows: Record<string, unknown>[]): SchemaNode {
  return { type: "table", props: { columns, rows } };
}
