export type Email = string & { readonly __brand: "Email" };

export function email(value: string): Email {
  if (!value.includes("@")) throw new Error("Invalid email");
  return value as Email;
}
