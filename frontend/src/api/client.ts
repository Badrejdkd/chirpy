const API_URL = import.meta.env.VITE_API_URL;
export const TOKEN_KEY = "chirpy.token";
export async function apiFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const token = localStorage.getItem(TOKEN_KEY);
  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", "Bearer " + token);
  const res = await fetch(API_URL + path, { ...options, headers });
  if (!res.ok) {
    // Une réponse d'une ancienne session ne doit pas fermer la nouvelle.
    if (res.status === 401 && token && token === localStorage.getItem(TOKEN_KEY)) {
      window.dispatchEvent(new Event("chirpy:logout"));
    }
    const body: { error?: string } = await res.json().catch(() => ({}));
    throw new Error(body.error ?? "HTTP " + res.status);
  }
  return res;
}
