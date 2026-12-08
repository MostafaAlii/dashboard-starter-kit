
import { useEffect, useState, type ReactNode } from "react";
import { Navigate } from "react-router-dom";

import { useAuthStore } from "../store/auth.store";
import { authService } from "../services/auth.service";

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const session = useAuthStore((state) => state.session);
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const clearSession = useAuthStore((state) => state.clearSession);

  const [checking, setChecking] = useState(Boolean(session && !user));

  useEffect(() => {
    let active = true;

    const verifySession = async () => {
      if (!session) {
        setChecking(false);
        return;
      }

      if (user) {
        setChecking(false);
        return;
      }

      setChecking(true);

      try {
        const response = await authService.me(session.guard);

        if (active) {
          if (!response.data) {
            throw new Error("Invalid session.");
          }

          setUser(response.data);
        }
      } catch {
        if (active) {
          clearSession();
        }
      } finally {
        if (active) {
          setChecking(false);
        }
      }
    };

    verifySession();

    return () => {
      active = false;
    };
  }, [session, user, setUser, clearSession]);

  if (!session) {
    return <Navigate to="/auth/admin/login" replace />;
  }

  if (checking) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
        }}
      >
        Loading...
      </div>
    );
  }

  if (!useAuthStore.getState().user) {
    return (
      <Navigate
        to={`/auth/${session.guard}/login`}
        replace
      />
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
