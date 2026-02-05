import { type ReactNode } from 'react';
import { hasPermission } from './hasPermission';
import type { Role } from './permissions';

interface CanProps {
  perform: string;
  role?: Role;
  district?: string;
  children: ReactNode;
}

/**
 * Permission Guard Component
 * Conditionally renders children based on user permissions
 * 
 * @example
 * <Can perform={PERMISSIONS.MANAGE_STUDENTS} role={userRole}>
 *   <button>Edit</button>
 * </Can>
 */
export const Can = ({ perform, role, district, children }: CanProps) => {
  // If no role is provided, don't render (placeholder until Redux is set up)
  if (!role) {
    return null;
  }
  
  const hasAccess = hasPermission(perform, role, district);
  
  if (!hasAccess) {
    return null;
  }
  
  return <>{children}</>;
};
