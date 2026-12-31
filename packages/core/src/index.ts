/**
 * Aether core.
 * Exports the define.* surface, Result type, and SchemaNode.
 */

/**
 * Result type for operations that can fail.
 * @template T - Success value type.
 * @template E - Error type.
 */
export type Result<T, E = string> =
  | { ok: true; value: T }
  | { ok: false; error: E };

/**
 * Create a success result.
 * @param value - The success value.
 * @returns Ok result.
 */
export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

/**
 * Create an error result.
 * @param error - The error value.
 * @returns Err result.
 */
export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

/**
 * Schema node for server-driven UI.
 */
export interface SchemaNode {
  /** Node type (column, row, text, button, etc.). */
  type: string;
  /** Node props. */
  props?: Record<string, unknown>;
  /** Child nodes. */
  children?: SchemaNode[];
}

/**
 * Define surface for authoring.
 */
export const define = {
  /**
   * Define a business rule.
   * @param config - Rule configuration.
   * @returns Rule definition.
   */
  rule<T, R>(config: {
    owner: string;
    intent: string;
    run: (input: T) => Result<R>;
  }) {
    return config;
  },

  /**
   * Define a page.
   * @param config - Page configuration.
   * @returns Page definition.
   */
  page<T>(config: {
    route: string;
    intent: string;
    view: (state: T) => SchemaNode;
  }) {
    return config;
  },

  /**
   * Define a query.
   * @param config - Query configuration.
   * @returns Query definition.
   */
  query<T>(config: {
    owner: string;
    intent: string;
    run: () => T;
  }) {
    return config;
  },

  /**
   * Define a widget.
   * @param config - Widget configuration.
   * @returns Widget definition.
   */
  widget<T>(config: {
    owner: string;
    intent: string;
    view: (props: T) => SchemaNode;
  }) {
    return config;
  },

  /**
   * Define an app.
   * @param config - App configuration.
   * @returns App definition.
   */
  app(config: {
    name: string;
    packages: string[];
    targets: string[];
  }) {
    return config;
  },
};
