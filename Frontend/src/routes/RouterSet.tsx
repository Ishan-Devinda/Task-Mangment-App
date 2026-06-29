import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import ProtectedRoute from "./ProtectedRoute";
import AuthLayout from "@/pages/auth/AuthLayout";
import Login from "@/pages/auth/Login";
import SignUp from "@/pages/auth/SignUp";
import ChangeCredentials from "@/pages/auth/ChangeCredentials";
import MainLayout from "@/components/layout/MainLayout";
import TasksPage from "@/pages/tasks/TasksPage";
import UsersPage from "@/pages/admin/UsersPage";
import ProfilePage from "@/pages/profile/ProfilePage";

export default function RouterSet() {
  const { isAuthenticated, mustChangePassword } = useAuth();

  return (
    <Routes>
      {/* Public auth rout*/}
      <Route element={<AuthLayout />}>
        <Route path="/sign-in" element={<Login />} />
        <Route path="/sign-up" element={<SignUp />} />
      </Route>

      {/*Forced first-admin credential change*/}
      <Route path="/change-credentials" element={<ChangeCredentials />} />

      {/*Protected app*/}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="/tasks" replace />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route
          path="users"
          element={
            <ProtectedRoute adminOnly>
              <UsersPage />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Fallback*/}
      <Route
        path="*"
        element={
          <Navigate
            to={
              !isAuthenticated
                ? "/sign-in"
                : mustChangePassword
                  ? "/change-credentials"
                  : "/tasks"
            }
            replace
          />
        }
      />
    </Routes>
  );
}
