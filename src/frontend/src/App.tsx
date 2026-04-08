import { Skeleton } from "@/components/ui/skeleton";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { AuthGuard } from "./components/AuthGuard";
import { useAuth } from "./hooks/useAuth";
import { usePermissions } from "./hooks/usePermissions";

// Lazy-loaded pages
const LandingPage = lazy(() => import("./pages/LandingPage"));
const PermissionsPage = lazy(() => import("./pages/PermissionsPage"));
const AnalysisPage = lazy(() => import("./pages/AnalysisPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const AnalysisDetailPage = lazy(() => import("./pages/AnalysisDetailPage"));

function PageLoader() {
  return (
    <div className="flex flex-col gap-4 p-8 max-w-lg mx-auto mt-16">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-32 w-full rounded-xl mt-4" />
    </div>
  );
}

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  ),
});

// Routes
const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <AuthGuard>
      <LandingPage />
    </AuthGuard>
  ),
});

const permissionsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/permissions",
  component: () => (
    <AuthGuard>
      <PermissionsPage />
    </AuthGuard>
  ),
});

const analysisRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/analysis",
  component: () => (
    <AuthGuard requirePermissions>
      <AnalysisPage />
    </AuthGuard>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <AuthGuard requirePermissions>
      <DashboardPage />
    </AuthGuard>
  ),
});

const analysisDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/analysis/$id",
  component: () => (
    <AuthGuard requirePermissions>
      <AnalysisDetailPage />
    </AuthGuard>
  ),
});

const routeTree = rootRoute.addChildren([
  landingRoute,
  permissionsRoute,
  analysisRoute,
  dashboardRoute,
  analysisDetailRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
