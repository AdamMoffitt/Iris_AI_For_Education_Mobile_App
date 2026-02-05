// Manage the layout for protected routes to allow only authenticated users

import { Outlet, Navigate, useLocation } from 'react-router-dom';
import { PUBLIC_PATHS, PROTECTED_PATHS } from '@/config/path';
import { hasPermission } from './hasPermission';
import { PERMISSIONS } from './permissions';
import type { Role } from './permissions';
import { useAppSelector } from '@/store';

/**
 * Protected Layout Component
 * 
 * This layout protects routes that require authentication.
 * - Checks if user is authenticated using Redux
 * - Checks if user has permission to access the route
 * - Redirects to sign-in if not authenticated
 */
export const ProtectedLayout = () => {
  const location = useLocation();
  const authState = useAppSelector((state) => state.auth);
  
  // Check authentication based on access_token or user_id
  const isAuthenticated = Boolean(
    authState.access_token || authState.user.user_id
  );
  const userRole: Role | undefined = authState.user.role;
  const userDistrict: string | undefined = authState.user.district_id;
  
  // Redirect to sign-in if not authenticated
  if (!isAuthenticated) {
    return <Navigate to={PUBLIC_PATHS.HOME} state={{ from: location }} replace />;
  }
  
  // Check route permissions based on current path
  const currentPath = location.pathname;
  
  // Map routes to required permissions
  const routePermissionMap: Record<string, string> = {
    [PROTECTED_PATHS.DASHBOARD]: PERMISSIONS.VIEW_DASHBOARD,
    // Add more route-permission mappings as needed
  };
  
  const requiredPermission = routePermissionMap[currentPath];
  
  // If route requires a specific permission, check it
  if (requiredPermission && userRole) {
    const hasRoutePermission = hasPermission(requiredPermission, userRole, userDistrict);
    
    if (!hasRoutePermission) {
      // Redirect to dashboard if user doesn't have permission for this route
      return <Navigate to={PROTECTED_PATHS.DASHBOARD} replace />;
    }
  }
  
  return <Outlet />;
};