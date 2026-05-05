import { lazy, Suspense, type ReactNode } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "@/App";
import { ROUTE_PATHS } from "@/routes/paths";
import { ProtectedRoute } from "@/routes/protected-route";
import { AuthLayout } from "@/app/layouts/auth-layout";
import { DashboardLayout } from "@/app/layouts/dashboard-layout";
import { Loader } from "@/components/ui/loader";
import { ErrorState } from "@/components/ui/error-state";

const LoginPage = lazy(() => import("@/features/auth/pages/login-page"));
const TodosPage = lazy(() => import("@/features/todos/pages/todos-page"));

const suspense = (element: ReactNode) => <Suspense fallback={<Loader />}>{element}</Suspense>;

export const router = createBrowserRouter([
  {
    path: ROUTE_PATHS.root,
    element: <App />,
    errorElement: (
      <ErrorState title="Something went wrong" description="Try refreshing the page." />
    ),
    children: [
      {
        element: <AuthLayout />,
        children: [{ path: ROUTE_PATHS.login, element: suspense(<LoginPage />) }],
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <DashboardLayout />,
            children: [
              { path: ROUTE_PATHS.todos, element: suspense(<TodosPage />) },
              { path: ROUTE_PATHS.root, element: <Navigate to={ROUTE_PATHS.todos} replace /> },
            ],
          },
        ],
      },
    ],
  },
]);
