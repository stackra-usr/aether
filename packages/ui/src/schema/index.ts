/**
 * Schema types for server-driven UI.
 */
import type { SchemaNode } from "@aether/contracts";

export type { SchemaNode };

/** Layout nodes. */
export interface ColumnNode extends SchemaNode { type: "column"; }
export interface RowNode extends SchemaNode { type: "row"; }
export interface GridNode extends SchemaNode { type: "grid"; props?: { columns?: number }; }
export interface SectionNode extends SchemaNode { type: "section"; }

/** Text nodes. */
export interface TextNode extends SchemaNode { type: "text"; props?: { value?: string }; }
export interface HeadingNode extends SchemaNode { type: "heading"; props?: { value?: string; level?: 1 | 2 | 3 }; }

/** Input nodes. */
export interface TextInputNode extends SchemaNode { type: "text-input"; props?: { name?: string; label?: string; value?: string }; }
export interface NumberInputNode extends SchemaNode { type: "number-input"; props?: { name?: string; label?: string; value?: number }; }
export interface TextareaNode extends SchemaNode { type: "textarea"; props?: { name?: string; label?: string; value?: string }; }
export interface SelectNode extends SchemaNode { type: "select"; props?: { name?: string; label?: string; options?: { value: string; label: string }[] }; }

/** Action nodes. */
export interface ButtonNode extends SchemaNode { type: "button"; props?: { label?: string; action?: string; variant?: "primary" | "secondary" | "danger" }; }

/** Display nodes. */
export interface BadgeNode extends SchemaNode { type: "badge"; props?: { value?: string; variant?: "success" | "warning" | "error" | "info" }; }
export interface ImageNode extends SchemaNode { type: "image"; props?: { src?: string; alt?: string }; }
export interface ListNode extends SchemaNode { type: "list"; props?: { items?: { id: string; primary: string; secondary?: string }[] }; }
export interface TableNode extends SchemaNode { type: "table"; props?: { columns?: { key: string; label: string }[]; rows?: Record<string, unknown>[] }; }

/** All node types. */
export type Node =
  | ColumnNode | RowNode | GridNode | SectionNode
  | TextNode | HeadingNode
  | TextInputNode | NumberInputNode | TextareaNode | SelectNode
  | ButtonNode
  | BadgeNode | ImageNode | ListNode | TableNode;
