/**
 * Enum base.
 * Creates a typed enum from an object.
 */
export const Enum = {
  of<T extends Record<string, string>>(values: T): T & { values: T[keyof T][] } {
    return { ...values, values: Object.values(values) };
  },
};

export type EnumValue<T> = T extends { values: (infer V)[] } ? V : never;
