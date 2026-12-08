
import type { RouteObject } from "react-router-dom";

import DashboardLayout from "../../core/components/layout/DashboardLayout";
import ProtectedRoute from "../auth/components/ProtectedRoute";

import DashboardPage from "./pages/DashboardPage";

const dashboardRoutes: RouteObject = {
  path: "/",
  element: (
    <ProtectedRoute>
      <DashboardLayout />
    </ProtectedRoute>
  ),
  children: [
    {
      index: true,
      element: <DashboardPage />,
    },
  ],
};

export default dashboardRoutes;
