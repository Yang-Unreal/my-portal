/**
 * API 请求辅助函数。
 *
 * - 客户端侧使用相对路径，通过 Vite 开发服务器的 `/api` 代理转发到 Rust 后端；
 * - SSR 侧（如未来需要）拼接 `VITE_SERVER_URL` 作为绝对地址，避免在 Node 中对
 *   `/api/...` 调用 `fetch` 时抛出 `Invalid URL`。
 */
const API_BASE = typeof window !== "undefined" ? "" : (import.meta.env.VITE_SERVER_URL ?? "");

export type Project = {
  id: string;
  name: string;
  description: string | null;
  status: string;
  created_at: string;
};

export async function api<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
  const url = typeof input === "string" ? `${API_BASE}${input.replace(/^\/?/, "/")}` : input;
  const res = await fetch(url, init);
  if (!res.ok) {
    const text = (await res.text().catch(() => "")) || String(res.status);
    throw new Error(text);
  }
  if (res.status === 204 || res.status === 205) {
    return undefined as T;
  }
  return (await res.json()) as T;
}
