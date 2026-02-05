// Returns true false based on user role

import type { Role } from './permissions';
import { ROLE_PERMISSIONS } from './permissions';

/**
 * Checks if a user with the given role (and optionally district) has a specific permission
 * @param permission - The permission string to check
 * @param role - The user's role
 * @param district - Optional district_id for district-based restrictions (future implementation)
 * @returns true if the user has the permission, false otherwise
 */
export function hasPermission(
  permission: string,
  role: Role,
  district?: string
): boolean {
  // Get permissions for the role
  const rolePermissions = ROLE_PERMISSIONS[role] || [];
  
  // Check if role has the permission
  const hasRolePermission = rolePermissions.includes(permission);
  
  // Future: Add district-based permission logic here
  // For now, district parameter is accepted but not used
  if (district) {
    // Placeholder for district-based restrictions
    // This will be implemented when API/Redux is set up
  }
  
  return hasRolePermission;
}