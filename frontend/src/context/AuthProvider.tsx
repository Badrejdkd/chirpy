import { useCallback, useEffect, useReducer } from "react";
import type { ReactNode } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { apiFetch, TOKEN_KEY } from "../api/client";
import type { User } from "../types";
import { AuthContext } from "./AuthContext";
import type { AuthAction, AuthState } from "./AuthContext";

function authReducer(_state: AuthState, action: AuthAction): AuthState {
  return action.type === "login" ? { status: "authed", user: action.user } : { status: "anon" };
}
function initAuth(): AuthState {
  return { status: localStorage.getItem(TOKEN_KEY) ? "loading" : "anon" };
}
export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, undefined, initAuth);
  const queryClient = useQueryClient();
  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    queryClient.clear();
    dispatch({ type: "logout" });
  }, [queryClient]);
  useEffect(() => {
    window.addEventListener("chirpy:logout", logout);
    return () => window.removeEventListener("chirpy:logout", logout);
  }, [logout]);
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    const controller = new AbortController();
    async function restoreSession() {
      try {
        const res = await apiFetch("/auth/me", { signal: controller.signal });
        const user: User = await res.json();
        if (!controller.signal.aborted) dispatch({ type: "login", user });
      } catch {
        if (!controller.signal.aborted) logout();
      }
    }
    void restoreSession();
    return () => controller.abort();
  }, [logout]);
  async function authenticate(path: string, credentials: { username: string; password: string; displayName?: string }) {
    const res = await apiFetch(path, { method: "POST", body: JSON.stringify(credentials) });
    const { token, user }: { token: string; user: User } = await res.json();
    localStorage.setItem(TOKEN_KEY, token);
    queryClient.clear();
    dispatch({ type: "login", user });
  }
  async function login(username: string, password: string) {
    await authenticate("/auth/login", { username, password });
  }
  async function register(username: string, password: string, displayName: string) {
    await authenticate("/auth/register", { username, password, displayName });
  }
  return <AuthContext.Provider value={{ status: state.status, user: state.status === "authed" ? state.user : null, login, register, logout }}>{children}</AuthContext.Provider>;
}
