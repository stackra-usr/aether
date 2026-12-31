/**
 * Core contracts.
 * Authoring surface types.
 */

/** Result type. */
export type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };

/** Schema node for server-driven UI. */
export interface SchemaNode {
  type: string;
  props?: Record<string, unknown>;
  children?: SchemaNode[];
}

/** Page definition. */
export interface Page<T = unknown> {
  route: string;
  intent: string;
  view: (state: T) => SchemaNode;
}

/** Rule definition. */
export interface Rule<T = unknown, R = unknown> {
  owner: string;
  intent: string;
  run: (input: T) => Result<R>;
}

/** Query definition. */
export interface Query<T = unknown> {
  owner: string;
  intent: string;
  run: () => T;
}

/** Widget definition. */
export interface Widget<T = unknown> {
  owner: string;
  intent: string;
  view: (props: T) => SchemaNode;
}

/** App definition. */
export interface App {
  name: string;
  packages: string[];
  targets: string[];
}
