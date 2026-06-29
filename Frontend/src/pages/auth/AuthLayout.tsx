import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import authIllustration from "@/assets/auth-illustration.png";

const AuthLayout = () => {
  const { isAuthenticated, mustChangePassword } = useAuth();

  if (isAuthenticated) {
    return (
      <Navigate
        to={mustChangePassword ? "/change-credentials" : "/tasks"}
        replace
      />
    );
  }

  return (
    <div className="flex min-h-screen bg-white">
      {/* Left: brand + auth form */}
      <div className="flex w-full flex-col justify-center px-6 py-10 sm:px-12 lg:w-1/2 lg:px-20">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white">
              T
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">TaskFlow</h1>
              <p className="text-xs text-slate-500">Team Workflow App</p>
            </div>
          </div>

          <Outlet />

          <p className="mt-10 text-xs text-slate-400">
            © {new Date().getFullYear()} TaskFlow. Built for the team.
          </p>
        </div>
      </div>

      {/* Right: illustration (hidden on small screens) */}
      <div className="hidden items-center justify-center bg-white p-12 lg:flex lg:w-1/2">
        <img
          src={authIllustration}
          alt="Team collaborating on a task board"
          className="max-h-[80vh] w-full max-w-2xl object-contain"
        />
      </div>
    </div>
  );
};

export default AuthLayout;
