import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { usePermissions } from "../hooks/usePermissions";

interface AuthGuardProps {
  children: React.ReactNode;
  requirePermissions?: boolean;
}

export function AuthGuard({
  children,
  requirePermissions = false,
}: AuthGuardProps) {
  const { isAuthenticated, isLoading } = useAuth();
  const { data: permissions, isLoading: permsLoading } = usePermissions();
  const navigate = useNavigate();
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  useEffect(() => {
    if (isLoading) return;

    // Redirect authenticated users away from the public landing page
    if (isAuthenticated && pathname === "/") {
      navigate({ to: "/dashboard" });
      return;
    }

    if (!isAuthenticated && pathname !== "/") {
      navigate({ to: "/" });
      return;
    }

    if (isAuthenticated && requirePermissions && !permsLoading) {
      const hasPermissions =
        permissions?.cameraGranted || permissions?.dataUsageGranted;
      if (!hasPermissions && pathname !== "/permissions") {
        navigate({ to: "/permissions" });
      }
    }
  }, [
    isAuthenticated,
    isLoading,
    permissions,
    permsLoading,
    pathname,
    navigate,
    requirePermissions,
  ]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4 p-8">
          <div className="w-12 h-12 rounded-full bg-primary/20 animate-pulse" />
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-3 w-32" />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
