/**
 * HTTP client.
 */

export interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  headers?: Record<string, string>;
  body?: unknown;
}

export interface Response<T> {
  ok: boolean;
  status: number;
  data: T;
}

/**
 * Make an HTTP request.
 */
export async function request<T>(url: string, options: RequestOptions = {}): Promise<Response<T>> {
  const res = await fetch(url, {
    method: options.method ?? "GET",
    headers: { "Content-Type": "application/json", ...options.headers },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await res.json();
  return { ok: res.ok, status: res.status, data };
}

/** GET request. */
export function get<T>(url: string): Promise<Response<T>> {
  return request<T>(url, { method: "GET" });
}

/** POST request. */
export function post<T>(url: string, body: unknown): Promise<Response<T>> {
  return request<T>(url, { method: "POST", body });
}
