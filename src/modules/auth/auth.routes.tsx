
import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom";

import AuthLayout from "./layouts/AuthLayout";
import LoginPage from "./pages/LoginPage";
import LockScreenPage from "./pages/LockScreenPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";

const authRoutes: RouteObject = {
  path: "/auth",
  element: <AuthLayout />,
  children: [
    {
      index: true,
      element: <Navigate to="/auth/admin/login" replace />,
    },
    {
      path: ":guard/login",
      element: <LoginPage />,
    },
    {
      path: ":guard/forgot-password",
      element: <ForgotPasswordPage />,
    },
    {
      path: ":guard/reset-password",
      element: <ResetPasswordPage />,
    },
    {
      path: ":guard/lock-screen",
      element: <LockScreenPage />,
    },
  ],
};

export default authRoutes;
