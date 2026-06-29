import { Navigate } from "react-router-dom";
import { Result, Button } from "antd";
import { useAuth } from "@/hooks/useAuth";
import type { ReactNode } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
  adminOnly?: boolean;
}

const ProtectedRoute = ({
  children,
  adminOnly = false,
}: ProtectedRouteProps) => {
  const { isAuthenticated, isAdmin, mustChangePassword } = useAuth();

  if (!isAuthenticated) return <Navigate to="/sign-in" replace />;

  if (mustChangePassword) return <Navigate to="/change-credentials" replace />;

  if (adminOnly && !isAdmin) {
    return (
      <Result
        status="403"
        title="403"
        subTitle="Sorry, this area is for administrators only."
        extra={
          <Button type="primary" href="/tasks">
            Back to tasks
          </Button>
        }
      />
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
