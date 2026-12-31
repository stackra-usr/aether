/**
 * Schema node for server-driven UI.
 */
export interface SchemaNode {
  type: string;
  props?: Record<string, unknown>;
  children?: SchemaNode[];
}
