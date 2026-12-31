/**
 * Validation utilities.
 */
import { ValidationError } from "@aether/errors";

/**
 * Validate email format.
 * @param email - Email to validate.
 * @returns True if valid.
 */
export function isEmail(email: string): boolean {
  return email.includes("@") && email.includes(".");
}

/**
 * Validate required field.
 * @param value - Value to check.
 * @param field - Field name for error.
 * @throws ValidationError if empty.
 */
export function required(value: unknown, field: string): void {
  if (value === undefined || value === null || value === "") {
    throw new ValidationError(`${field} is required`, field);
  }
}

/**
 * Validate string length.
 * @param value - String to check.
 * @param min - Minimum length.
 * @param max - Maximum length.
 * @param field - Field name for error.
 * @throws ValidationError if out of range.
 */
export function length(value: string, min: number, max: number, field: string): void {
  if (value.length < min || value.length > max) {
    throw new ValidationError(`${field} must be ${min}-${max} characters`, field);
  }
}

/**
 * Validate number range.
 * @param value - Number to check.
 * @param min - Minimum value.
 * @param max - Maximum value.
 * @param field - Field name for error.
 * @throws ValidationError if out of range.
 */
export function range(value: number, min: number, max: number, field: string): void {
  if (value < min || value > max) {
    throw new ValidationError(`${field} must be ${min}-${max}`, field);
  }
}
