export type PublicId = string & { readonly __brand: "PublicId" };

export function publicId(prefix: string): PublicId {
  const id = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${id}` as PublicId;
}
