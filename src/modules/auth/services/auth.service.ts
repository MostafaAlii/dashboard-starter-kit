import { apiClient } from "../../../core/api";
import type { ApiResponse } from "../../../core/api";
import { AUTH_GUARDS, type AuthGuard } from "../config/auth-guards";

import type {
  AuthUser,
  ChangePasswordPayload,
  ForgotPasswordPayload,
  LockStatus,
  LoginCredentials,
  LoginResponse,
  RefreshResponse,
  ResetPasswordPayload,
  UnlockPayload,
} from "../types/auth.types";

import type { AxiosRequestConfig } from "axios";

const endpoint = (guard: AuthGuard, action: string) =>
  `/${AUTH_GUARDS[guard].endpoint}/${action}`;

export const authService = {
  async login(guard: AuthGuard, credentials: LoginCredentials) {
    const { data } = await apiClient.post<ApiResponse<LoginResponse>>(
      endpoint(guard, "login"),
      credentials,
    );

    return data;
  },

  async refresh(guard: AuthGuard, token: string) {
    const config: AxiosRequestConfig = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    const { data } = await apiClient.post<ApiResponse<RefreshResponse>>(
      endpoint(guard, "refresh"),
      {},
      config,
    );

    return data;
  },

  async logout(guard: AuthGuard) {
    const { data } = await apiClient.post<ApiResponse<null>>(
      endpoint(guard, "logout"),
    );

    return data;
  },

  async me(guard: AuthGuard) {
    const { data } = await apiClient.get<ApiResponse<AuthUser>>(
      endpoint(guard, "me"),
    );

    return data;
  },

  async changePassword(guard: AuthGuard, payload: ChangePasswordPayload) {
    const { data } = await apiClient.post<ApiResponse<null>>(
      endpoint(guard, "change-password"),
      payload,
    );

    return data;
  },

  async forgotPassword(guard: AuthGuard, payload: ForgotPasswordPayload) {
    const { data } = await apiClient.post<ApiResponse<null>>(
      endpoint(guard, "forgot-password"),
      payload,
    );

    return data;
  },

  async resetPassword(guard: AuthGuard, payload: ResetPasswordPayload) {
    const { data } = await apiClient.post<ApiResponse<null>>(
      endpoint(guard, "reset-password"),
      payload,
    );

    return data;
  },

  async lock(guard: AuthGuard) {
    const { data } = await apiClient.post<ApiResponse<LockStatus>>(
      endpoint(guard, "lock"),
    );

    return data;
  },

  async lockStatus(guard: AuthGuard) {
    const { data } = await apiClient.get<ApiResponse<LockStatus>>(
      endpoint(guard, "lock-status"),
    );

    return data;
  },

  async unlock(guard: AuthGuard, payload: UnlockPayload) {
    const { data } = await apiClient.post<ApiResponse<LockStatus>>(
      endpoint(guard, "unlock"),
      payload,
    );

    return data;
  },
};

export default authService;
