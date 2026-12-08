import { create } from "zustand";

import { authStorage } from "../services/auth.storage";

import type { AuthSession, AuthUser, LockStatus } from "../types/auth.types";

interface AuthState {
  session: AuthSession | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLocked: boolean;
  lockTimer: number;

  setSession: (session: AuthSession, user: AuthUser) => void;
  setUser: (user: AuthUser | null) => void;
  setLockStatus: (status: LockStatus) => void;
  clearSession: () => void;
  updateSession: (session: AuthSession) => void;
}

const initialSession = authStorage.get();

export const useAuthStore = create<AuthState>((set) => ({
  session: initialSession,
  user: null,
  isAuthenticated: Boolean(initialSession),
  isLocked: false,
  lockTimer: 0,

  setSession: (session, user) => {
    authStorage.set(session);

    set({
      session,
      user,
      isAuthenticated: true,
      isLocked: false,
      lockTimer: 0,
    });
  },

  setUser: (user) => set({ user }),

  setLockStatus: (status) =>
    set({
      isLocked: status.locked,
      lockTimer: status.timer,
    }),

  updateSession: (session) => {
    authStorage.set(session);
    set({ session, isAuthenticated: true });
  },

  clearSession: () => {
    authStorage.clear();

    set({
      session: null,
      user: null,
      isAuthenticated: false,
      isLocked: false,
      lockTimer: 0,
    });
  },
}));

export default useAuthStore;
