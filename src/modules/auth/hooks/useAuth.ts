import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

import { useAuthStore } from "../store/auth.store";
import { authService } from "../services/auth.service";
import type { AuthGuard } from "../config/auth-guards";
import type { AuthSession, LoginCredentials } from "../types/auth.types";

export function useAuth() {
  const navigate = useNavigate();

  const {
    session,
    user,
    isAuthenticated,
    isLocked,
    setSession,
    setUser,
    clearSession,
  } = useAuthStore();

  const login = useCallback(
    async (guard: AuthGuard, credentials: LoginCredentials) => {
      const response = await authService.login(guard, credentials);
      const payload = response.data;

      if (!payload) {
        throw new Error(response.message || "Login failed.");
      }

      const newSession: AuthSession = {
        guard,
        accessToken: payload.access_token,
        tokenType: payload.token_type,
        expiresIn: payload.expires_in,
        expiresAt: Date.now() + payload.expires_in * 1000,
      };

      setSession(newSession, payload.user);

      navigate("/", { replace: true });

      return payload;
    },
    [navigate, setSession],
  );

  const logout = useCallback(async () => {
    const currentSession = useAuthStore.getState().session;

    const loginPath = currentSession
      ? `/auth/${currentSession.guard}/login`
      : "/auth/admin/login";

    try {
      if (currentSession) {
        await authService.logout(currentSession.guard);
      }
    } finally {
      clearSession();

      window.location.replace(loginPath);
    }
  }, [clearSession]);

  const fetchUser = useCallback(async () => {
    const currentSession = useAuthStore.getState().session;

    if (!currentSession) {
      return null;
    }

    const response = await authService.me(currentSession.guard);
    const currentUser = response.data;

    if (currentUser) {
      setUser(currentUser);
    }

    return currentUser;
  }, [setUser]);

  return {
    session,
    user,
    isAuthenticated,
    isLocked,
    login,
    logout,
    fetchUser,
  };
}

export default useAuth;
