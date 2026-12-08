import { env } from "../../../config/env";
import type { AuthSession } from "../types/auth.types";

const STORAGE_KEY = env.VITE_AUTH_TOKEN_KEY;

export const authStorage = {
  get(): AuthSession | null {
    if (typeof window === "undefined") return null;

    const value = sessionStorage.getItem(STORAGE_KEY);

    if (!value) return null;

    try {
      return JSON.parse(value) as AuthSession;
    } catch {
      this.clear();
      return null;
    }
  },

  set(session: AuthSession): void {
    if (typeof window === "undefined") return;

    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  },

  clear(): void {
    if (typeof window === "undefined") return;

    sessionStorage.removeItem(STORAGE_KEY);
  },
};

export default authStorage;
