/**
 * Aether core.
 * Exports the define.* surface, Result type, and SchemaNode.
 */

/**
 * Result type for operations that can fail.
 */
export type Result<T, E = string> =
  | { ok: true; value: T }
  | { ok: false; error: E };

/**
 * Create a success result.
 */
export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

/**
 * Create an error result.
 */
export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

/**
 * Schema node for server-driven UI.
 */
export interface SchemaNode {
  /** Node type. */
  type: string;
  /** Node props. */
  props?: Record<string, unknown>;
  /** Child nodes. */
  children?: SchemaNode[];
}

/**
 * Page definition.
 */
export interface PageDefinition<T = unknown> {
  route: string;
  intent: string;
  view: (state: T) => SchemaNode;
}

/**
 * Rule definition.
 */
export interface RuleDefinition<T = unknown, R = unknown> {
  owner: string;
  intent: string;
  run: (input: T) => Result<R>;
}

/**
 * Query definition.
 */
export interface QueryDefinition<T = unknown> {
  owner: string;
  intent: string;
  run: () => T;
}

/**
 * Widget definition.
 */
export interface WidgetDefinition<T = unknown> {
  owner: string;
  intent: string;
  view: (props: T) => SchemaNode;
}

/**
 * App definition.
 */
export interface AppDefinition {
  name: string;
  packages: string[];
  targets: string[];
}

/**
 * Define surface for authoring.
 */
export const define = {
  rule<T, R>(config: RuleDefinition<T, R>): RuleDefinition<T, R> {
    return config;
  },

  page<T>(config: PageDefinition<T>): PageDefinition<T> {
    return config;
  },

  query<T>(config: QueryDefinition<T>): QueryDefinition<T> {
    return config;
  },

  widget<T>(config: WidgetDefinition<T>): WidgetDefinition<T> {
    return config;
  },

  app(config: AppDefinition): AppDefinition {
    return config;
  },
};
