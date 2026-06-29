import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { logOut } from "@/redux/authSlice";
import { ROLES } from "@/utils/constants";

// Convenience hook for everything auth-related the UI needs:

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { token, data: user } = useAppSelector((state) => state.auth);

  const isAuthenticated = Boolean(token);
  const isAdmin = user?.role === ROLES.ADMIN;
  const mustChangePassword = Boolean(user?.mustChangePassword);

  const logout = () => {
    dispatch(logOut());
    window.location.replace("/sign-in");
  };

  return { token, user, isAuthenticated, isAdmin, mustChangePassword, logout };
};
