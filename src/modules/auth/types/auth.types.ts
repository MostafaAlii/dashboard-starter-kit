import type { AuthGuard } from "../config/auth-guards";

export interface AuthUser {
  id: number | string;
  name?: string;
  email?: string;
  company?: {
    id?: number | string;
    uuid?: string;
    name?: string;
  } | null;
  [key: string]: unknown;
}

export interface AuthSession {
  guard: AuthGuard;
  accessToken: string;
  tokenType: "bearer";
  expiresIn: number;
  expiresAt: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: AuthUser;
  access_token: string;
  token_type: "bearer";
  expires_in: number;
}

export interface RefreshResponse {
  access_token: string;
  token_type: "bearer";
  expires_in: number;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  email: string;
  token: string;
  password: string;
  password_confirmation: string;
}

export interface ChangePasswordPayload {
  current_password: string;
  password: string;
  password_confirmation: string;
}

export interface LockStatus {
  locked: boolean;
  timer: number;
}

export interface UnlockPayload {
  password: string;
}
