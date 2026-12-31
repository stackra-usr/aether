export type Url = string & { readonly __brand: "Url" };

export function url(value: string): Url {
  new URL(value);
  return value as Url;
}
