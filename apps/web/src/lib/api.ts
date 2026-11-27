/**
 * API 请求辅助函数。
 *
 * - 浏览器端使用相对路径 `/api/...`，走同域反向代理到后端；
 * - SSR/服务端阶段若设置了 `API_INTERNAL_URL`（如 `http://api:8080`），则自动拼接内网地址，
 *   避免 Node.js 对 `/api/...` 调用 `fetch` 时抛出 `Invalid URL`。
 */
const API_BASE =
  typeof window !== "undefined"
    ? ""
    : (import.meta.env.API_INTERNAL_URL ?? import.meta.env.VITE_SERVER_URL ?? "");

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
    const text = (await res.text().catch(() => "")) || "";
    let message: string;
    if (!text) {
      message = `请求失败 (HTTP ${res.status})`;
    } else if (res.headers.get("content-type")?.includes("text/html")) {
      message = `请求失败 (HTTP ${res.status})`;
    } else {
      message = text.length > 200 ? text.slice(0, 200) + "…" : text;
    }
    throw new Error(message);
  }
  if (res.status === 204 || res.status === 205) {
    return undefined as T;
  }
  return (await res.json()) as T;
}
