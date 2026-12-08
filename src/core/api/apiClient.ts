import axios, { type InternalAxiosRequestConfig, type AxiosError } from "axios";

import { env } from "../../config/env";
import { authStorage } from "../../modules/auth/services/auth.storage";
import { useAuthStore } from "../../modules/auth/store/auth.store";
import { AUTH_GUARDS } from "../../modules/auth/config/auth-guards";
import type { ApiResponse } from "./api.types";
import type {
  RefreshResponse,
  AuthSession,
} from "../../modules/auth/types/auth.types";

declare module "axios" {
  interface AxiosRequestConfig {
    _retry?: boolean;
  }
}

export const apiClient = axios.create({
  baseURL: env.VITE_API_URL,
  timeout: env.VITE_API_TIMEOUT,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

let refreshPromise: Promise<string> | null = null;

const isAuthEndpoint = (url?: string) =>
  /\/(login|refresh|forgot-password|reset-password)$/.test(url ?? "");

const clearAuthSession = () => {
  const session = authStorage.get();

  useAuthStore.getState().clearSession();

  if (typeof window !== "undefined") {
    const loginPath = session
      ? `/auth/${session.guard}/login`
      : "/auth/admin/login";

    window.location.replace(loginPath);
  }
};

const refreshAccessToken = async (session: AuthSession): Promise<string> => {
  const endpoint = AUTH_GUARDS[session.guard].endpoint;

  const response = await axios.post<ApiResponse<RefreshResponse>>(
    `${env.VITE_API_URL}/${endpoint}/refresh`,
    {},
    {
      timeout: env.VITE_API_TIMEOUT,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${session.accessToken}`,
      },
    },
  );

  const payload = response.data.data;

  if (!payload?.access_token) {
    throw new Error("Invalid refresh response.");
  }

  const updatedSession: AuthSession = {
    ...session,
    accessToken: payload.access_token,
    tokenType: payload.token_type,
    expiresIn: payload.expires_in,
    expiresAt: Date.now() + payload.expires_in * 1000,
  };

  useAuthStore.getState().updateSession(updatedSession);

  return payload.access_token;
};

// Attach access token to requests.
apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const session = authStorage.get();

  if (session && !isAuthEndpoint(config.url)) {
    config.headers.Authorization = `Bearer ${session.accessToken}`;
  }

  return config;
});

// Refresh token once after 401.
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      isAuthEndpoint(originalRequest.url)
    ) {
      return Promise.reject(error);
    }

    const session = authStorage.get();

    if (!session) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = refreshAccessToken(session).finally(() => {
          refreshPromise = null;
        });
      }

      const newToken = await refreshPromise;

      originalRequest.headers.Authorization = `Bearer ${newToken}`;

      return apiClient(originalRequest);
    } catch (refreshError) {
      clearAuthSession();
      return Promise.reject(refreshError);
    }
  },
);

export default apiClient;
