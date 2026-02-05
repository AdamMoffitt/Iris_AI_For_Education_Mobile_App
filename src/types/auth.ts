import type { Role } from '@/auth/permissions';

export type { Role } from '@/auth/permissions';

export type Permission = string;

export interface User{
  user_id: string;
  username: string;
  email: string;
  email_verified: boolean;
  first_name: string;
  last_name: string;
  role: Role;
  district_id: string;
  created_at: string;
  updated_at: string;
  school_id?: string;
  is_canvas_authenticated: boolean;
  is_google_authenticated: boolean;
  subscription_status: "active" | "past_due" | "canceled" | "unpaid";
  phone_number?: string;
  job?: string;
  about?: string;
  tier: "premium" | "basic" | "none";
}

export interface AuthState {
  access_token: string;
  id_token: string;
  refresh_token: string;
  challenge: string | null;
  session: string | null;
  user: User;
}
