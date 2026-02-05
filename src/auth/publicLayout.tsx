import { Outlet, Navigate, useLocation } from "react-router-dom";
import { PUBLIC_PATHS, PROTECTED_PATHS } from "@/config/path";
import { useAppSelector } from "@/store";

/**
 * Public Layout Component
 * 
 * This layout is for public routes (sign-in, sign-up, etc.)
 * - Redirects authenticated users to dashboard
 */
export const PublicLayout = () => {
  const location = useLocation();
  const authState = useAppSelector((state) => state.auth);
  
  // Check authentication based on access_token or user_id
  const isAuthenticated = Boolean(
    authState.access_token || authState.user.user_id
  );
  
  // Redirect authenticated users to dashboard
  if (isAuthenticated) {
    return <Navigate to={PROTECTED_PATHS.DASHBOARD} state={{ from: location }} replace />;
  }
  
  return <Outlet />;
};
