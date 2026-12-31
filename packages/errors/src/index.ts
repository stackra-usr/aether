/**
 * Error types.
 */

/**
 * Base Aether error.
 */
export class AetherError extends Error {
  constructor(message: string, public code?: string) {
    super(message);
    this.name = "AetherError";
  }
}

/**
 * Validation error.
 */
export class ValidationError extends AetherError {
  constructor(message: string, public field?: string) {
    super(message, "VALIDATION");
    this.name = "ValidationError";
  }
}

/**
 * Not found error.
 */
export class NotFoundError extends AetherError {
  constructor(message: string) {
    super(message, "NOT_FOUND");
    this.name = "NotFoundError";
  }
}

/**
 * Unauthorized error.
 */
export class UnauthorizedError extends AetherError {
  constructor(message: string = "Unauthorized") {
    super(message, "UNAUTHORIZED");
    this.name = "UnauthorizedError";
  }
}
