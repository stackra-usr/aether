/**
 * Intermediate representation.
 * Canonical, serializable application model.
 */

/** IR version. */
export const IR_VERSION = "0.1.0";

/** IR node types. */
export type IRNodeType = "app" | "package" | "page" | "rule" | "query" | "widget" | "schema";

/** Base IR node. */
export interface IRNode {
  /** Node type. */
  type: IRNodeType;
  /** Unique identifier. */
  id: string;
  /** Source location. */
  source?: { file: string; line: number };
}

/** App IR node. */
export interface IRApp extends IRNode {
  type: "app";
  name: string;
  packages: string[];
  targets: string[];
}

/** Package IR node. */
export interface IRPackage extends IRNode {
  type: "package";
  name: string;
  pages: IRPage[];
  rules: IRRule[];
  queries: IRQuery[];
  widgets: IRWidget[];
}

/** Page IR node. */
export interface IRPage extends IRNode {
  type: "page";
  route: string;
  intent: string;
  schema: IRSchema;
}

/** Rule IR node. */
export interface IRRule extends IRNode {
  type: "rule";
  owner: string;
  intent: string;
  inputType: string;
  outputType: string;
}

/** Query IR node. */
export interface IRQuery extends IRNode {
  type: "query";
  owner: string;
  intent: string;
  outputType: string;
}

/** Widget IR node. */
export interface IRWidget extends IRNode {
  type: "widget";
  owner: string;
  intent: string;
  schema: IRSchema;
}

/** Schema IR node. */
export interface IRSchema extends IRNode {
  type: "schema";
  schemaType: string;
  props: Record<string, unknown>;
  children: IRSchema[];
}

/**
 * Serialize IR to JSON.
 * @param node - IR node.
 * @returns JSON string.
 */
export function serialize(node: IRNode): string {
  return JSON.stringify(node, null, 2);
}

/**
 * Deserialize IR from JSON.
 * @param json - JSON string.
 * @returns IR node.
 */
export function deserialize(json: string): IRNode {
  return JSON.parse(json);
}
